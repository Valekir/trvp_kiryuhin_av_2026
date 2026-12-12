import type { FastifyInstance } from 'fastify';
import { normalize, validName, validType, type DishInput } from '@trvp/shared';
import { db } from '../db/client.js';
import { dishes } from '../db/schema.js';
import { ApiError } from '../lib/errors.js';

const fields = { id: dishes.id, name: dishes.name, type: dishes.type };

export const dishRoutes = async (app: FastifyInstance) => {
	app.get('/dishes', () => db.select(fields).from(dishes).all());

	app.post<{ Body: DishInput }>('/dishes', (req, res) => {
		if (!validName(req.body?.name) || !validType(req.body?.type)) {
			throw new ApiError(400);
		}

		const { name, type } = req.body;
		const dish = db
			.insert(dishes)
			.values({ id: crypto.randomUUID(), name: name.trim(), type, normalizedName: normalize(name) })
			.onConflictDoNothing()
			.returning(fields)
			.get();

		if (!dish) {
			throw new ApiError(409);
		}

		return res.code(201).send(dish);
	});
};
