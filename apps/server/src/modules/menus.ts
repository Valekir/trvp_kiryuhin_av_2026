import { eq } from 'drizzle-orm';
import type { FastifyInstance } from 'fastify';
import { TYPES, validDay, validVariant, type MenuInput } from '@trvp/shared';
import { db } from '../db/client.js';
import { menus, items } from '../db/schema.js';
import { ApiError, required, type ById } from '../lib/errors.js';

type Input = { Body: MenuInput };

const save = (data: MenuInput, id?: string) => {
	if (!validDay(data?.dayOfWeek) || !validVariant(data?.variant)) {
		throw new ApiError(400);
	}

	const { dayOfWeek, variant } = data;
	const day = db.select().from(menus).where(eq(menus.dayOfWeek, dayOfWeek)).all();

	if (day.some((menu) => menu.id !== id && menu.variant === variant)) {
		throw new ApiError(409);
	}

	if (!id) {
		const menu = { id: crypto.randomUUID(), dayOfWeek, variant };

		db.insert(menus).values(menu).run();

		return { ...menu, items: [] };
	}

	const menu = required(db.update(menus).set({ dayOfWeek, variant }).where(eq(menus.id, id)).returning().get());
	const positions = db.select().from(items).where(eq(items.menuId, id)).all();

	return { ...menu, items: positions.sort((a, b) => TYPES.indexOf(a.type) - TYPES.indexOf(b.type)) };
};

export const menuRoutes = async (app: FastifyInstance) => {
	app.get('/menus', () => {
		const variants = db.select().from(menus).all();
		const positions = db.select().from(items).all();

		positions.sort((a, b) => TYPES.indexOf(a.type) - TYPES.indexOf(b.type));

		return variants.map((menu) => ({ ...menu, items: positions.filter((item) => item.menuId === menu.id) }));
	});

	app.post<Input>('/menus', (req, res) => res.code(201).send(save(req.body)));

	app.patch<ById & Input>('/menus/:id', (req) => save(req.body, req.params.id));

	app.delete<ById>('/menus/:id', (req, res) => {
		required(db.delete(menus).where(eq(menus.id, req.params.id)).returning().get());

		return res.code(204).send();
	});
};
