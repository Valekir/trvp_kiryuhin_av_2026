import { and, eq, inArray } from 'drizzle-orm';
import type { FastifyInstance } from 'fastify';
import type { Expected, ItemCommand } from '@trvp/shared';
import { db } from '../db/client.js';
import { dishes, items, menus } from '../db/schema.js';
import { ApiError, id, required, type ById } from '../lib/errors.js';

type Request = ById & { Body: ItemCommand };

const current = (key: string, expected?: Expected) => {
	const item = required(db.select().from(items).where(eq(items.id, key)).get());

	if (expected && (expected.menuId !== item.menuId || expected.dishId !== item.dishId)) {
		throw new ApiError(409);
	}

	return item;
};

const save = (menuId: string, dishId: string, itemId?: string) => {
	const { type } = required(db.select().from(dishes).where(eq(dishes.id, dishId)).get());
	required(db.select().from(menus).where(eq(menus.id, menuId)).get());

	const slot = and(eq(items.menuId, menuId), eq(items.type, type));
	const existing = db.select().from(items).where(slot).get();

	if (existing && existing.id !== itemId) {
		throw new ApiError(409);
	}

	const values = { menuId, dishId, type };
	const item = { id: itemId ?? crypto.randomUUID(), ...values };

	if (itemId) {
		db.update(items).set(values).where(eq(items.id, itemId)).run();
	} else {
		db.insert(items).values(item).run();
	}

	return item;
};

export const itemRoutes = async (app: FastifyInstance) => {
	app.post<Request>('/menus/:id/items', (req, res) => {
		return res.code(201).send(save(req.params.id, id(req.body?.dishId)));
	});

	app.patch<Request>('/items/:id', (req) => {
		const dishId = id(req.body?.dishId);
		const item = current(req.params.id, req.body.expected);

		return save(item.menuId, dishId, item.id);
	});

	app.delete<Request>('/items/:id', (req, res) => {
		const item = current(req.params.id, req.body?.expected);

		db.delete(items).where(eq(items.id, item.id)).run();

		return res.code(204).send();
	});

	app.post<Request>('/items/:id/move', (req) => {
		const item = current(req.params.id, req.body?.expected);

		return save(id(req.body?.menuId), item.dishId, item.id);
	});

	app.post<Request>('/items/:id/swap', (req) => {
		const a = current(req.params.id, req.body?.expected);
		const b = current(id(req.body?.itemId), req.body.other);

		if (a.type !== b.type || a.menuId === b.menuId) {
			throw new ApiError(400);
		}

		return db.transaction((tx) => {
			const swapped = [
				{ ...a, menuId: b.menuId },
				{ ...b, menuId: a.menuId },
			];

			tx.delete(items)
				.where(inArray(items.id, [a.id, b.id]))
				.run();
			tx.insert(items).values(swapped).run();

			return swapped;
		});
	});
};
