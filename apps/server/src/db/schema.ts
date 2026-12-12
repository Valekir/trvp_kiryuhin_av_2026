import { sqliteTable, text, unique, foreignKey, check } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import { DAYS, TYPES } from '@trvp/shared';

export const menus = sqliteTable(
	'menus',
	{
		id: text().primaryKey(),
		dayOfWeek: text('day_of_week', { enum: DAYS }).notNull(),
		variant: text().notNull(),
	},
	(t) => [
		unique().on(t.dayOfWeek, t.variant),
		check('week', sql`${t.dayOfWeek} in ('mon','tue','wed','thu','fri','sat','sun')`),
		check('positive', sql`${t.variant} glob '[1-9]*' and ${t.variant} not glob '*[^0-9]*'`),
	],
);

export const dishes = sqliteTable(
	'dishes',
	{
		id: text().primaryKey(),
		name: text().notNull(),
		normalizedName: text('normalized_name').unique().notNull(),
		type: text({ enum: TYPES }).notNull(),
	},
	(t) => [unique().on(t.id, t.type), check('course', sql`${t.type} in ('salad','first','second','drink','dessert')`)],
);

export const items = sqliteTable(
	'menu_items',
	{
		id: text().primaryKey(),
		menuId: text('menu_id')
			.notNull()
			.references(() => menus.id, { onDelete: 'cascade' }),
		dishId: text('dish_id').notNull(),
		type: text({ enum: TYPES }).notNull(),
	},
	(t) => [
		unique().on(t.menuId, t.type),
		foreignKey({ columns: [t.dishId, t.type], foreignColumns: [dishes.id, dishes.type] }),
	],
);
