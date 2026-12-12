export type Day = (typeof DAYS)[number];

export type DishType = (typeof TYPES)[number];

export interface MenuInput {
	dayOfWeek: Day;
	variant: string;
}

export interface DishInput {
	name: string;
	type: DishType;
}

export interface Dish extends DishInput {
	id: string;
}

export interface Item {
	id: string;
	menuId: string;
	dishId: string;
	type: DishType;
}

export interface Menu extends MenuInput {
	id: string;
	items: Item[];
}

export interface Expected {
	menuId: string;
	dishId: string;
}

export interface ItemCommand {
	dishId?: string;
	menuId?: string;
	itemId?: string;
	expected?: Expected;
	other?: Expected;
}

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

export const TYPES = ['salad', 'first', 'second', 'drink', 'dessert'] as const;

export const validVariant = (value: unknown): value is string => {
	return typeof value === 'string' && /^[1-9]\d*$/.test(value);
};

export const validName = (value: unknown): value is string => {
	return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 100;
};

export const validType = (value: unknown): value is DishType => {
	return TYPES.some((t) => t === value);
};

export const validDay = (value: unknown): value is Day => {
	return DAYS.some((d) => d === value);
};

export const normalize = (name: string) => {
	return name.trim().normalize().toLowerCase();
};
