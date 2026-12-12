import { TYPES, type DishType } from '@trvp/shared';

export const LABELS: Record<DishType, string> = {
	salad: 'Салат',
	first: 'Первое',
	second: 'Второе',
	drink: 'Напиток',
	dessert: 'Десерт',
};

export const DishTypes = () =>
	TYPES.map((type) => (
		<option key={type} value={type}>
			{LABELS[type]}
		</option>
	));
