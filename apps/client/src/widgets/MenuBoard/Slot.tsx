import type { DishType, Menu } from '@trvp/shared';
import { DishIcon, LABELS } from '@/entities/dish';
import { useBoard } from '@/entities/board';
import { useDishDrag, useDishDrop } from '@/features/dish-transfer';
import { Icon } from '@/shared/ui';
import styles from './Slot.module.css';

interface Props {
	menu: Menu;
	type: DishType;
}

export const Slot = ({ menu, type }: Props) => {
	const { dishes, setModal } = useBoard();

	const item = menu.items.find((i) => i.type === type);
	const dish = dishes.find((d) => d.id === item?.dishId);

	const drag = useDishDrag(dish && { dish, item });
	const drop = useDishDrop(menu.id, type, item);

	return (
		<button
			className={dish ? styles.row : styles.empty}
			onClick={() => setModal({ kind: 'item', menu, type, item })}
			{...drag}
			{...drop}
		>
			{dish ? (
				<>
					<DishIcon type={type} />
					<span className={styles.name}>
						<small>{LABELS[type]}</small>
						<strong title={dish.name}>{dish.name}</strong>
					</span>
					<Icon name="grip-vertical" size={16} />
				</>
			) : (
				<>
					<Icon name="plus" size={16} />
					{LABELS[type]}
				</>
			)}
		</button>
	);
};
