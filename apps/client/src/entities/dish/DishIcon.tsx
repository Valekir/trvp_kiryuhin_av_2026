import type { DishType } from '@trvp/shared';
import { Icon } from '@/shared/ui';
import styles from './DishIcon.module.css';

const ICONS = {
	salad: 'salad',
	first: 'soup',
	second: 'cooking-pot',
	drink: 'cup-soda',
	dessert: 'cake-slice',
};

export const DishIcon = ({ type }: { type: DishType }) => {
	return (
		<span className={styles.icon}>
			<Icon name={ICONS[type]} size={24} />
		</span>
	);
};
