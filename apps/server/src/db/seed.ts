import { randomInt } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DAYS, TYPES, normalize, type DishType } from '@trvp/shared';
import { config } from '../config.js';
import { db } from './client.js';
import { dishes, items, menus } from './schema.js';

export const seed = (reset = false) => {
	db.transaction((tx) => {
		if (reset) {
			tx.delete(menus).run();
			tx.delete(dishes).run();
		} else if (tx.select().from(dishes).get()) {
			return;
		}

		const names: Record<DishType, string[]> = JSON.parse(readFileSync(`${config.mocks}/dishes.json`, 'utf8'));
		const catalog = TYPES.map((type) =>
			names[type].map((name) => ({ id: crypto.randomUUID(), name, type, normalizedName: normalize(name) })),
		);

		tx.insert(dishes).values(catalog.flat()).run();

		for (const dayOfWeek of DAYS) {
			const variants = dayOfWeek === 'sat' || dayOfWeek === 'sun' ? ['1'] : ['1', '2'];

			for (const variant of variants) {
				const menuId = crypto.randomUUID();
				const empty = variant === '2' ? randomInt(TYPES.length) : -1;

				tx.insert(menus).values({ id: menuId, dayOfWeek, variant }).run();

				const positions = catalog
					.filter((_, i) => i !== empty)
					.map((group) => {
						const dish = group[randomInt(group.length)];

						return { id: crypto.randomUUID(), menuId, dishId: dish.id, type: dish.type };
					});

				tx.insert(items).values(positions).run();
			}
		}
	});
};
