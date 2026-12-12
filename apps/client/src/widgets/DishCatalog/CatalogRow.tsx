import type { Dish } from '@trvp/shared';
import { DishIcon, LABELS } from '@/entities/dish';
import { useDishDrag } from '@/features/dish-transfer';
import { Icon } from '@/shared/ui';
import styles from './CatalogRow.module.css';

interface Props {
	dish: Dish;
}

export const CatalogRow = ({ dish }: Props) => {
	const drag = useDishDrag({ dish });

	return (
		<div className={styles.catalogRow} {...drag}>
			<Icon name="grip-vertical" size={16} />
			<DishIcon type={dish.type} />
			<span className={styles.name}>
				{dish.name}
				<small>{LABELS[dish.type]}</small>
			</span>
		</div>
	);
};
