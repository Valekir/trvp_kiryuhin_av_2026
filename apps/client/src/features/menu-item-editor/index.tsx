import { useState } from 'react';
import type { DishType, Item, Menu } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { DishTypes } from '@/entities/dish';
import { Dialog } from '@/shared/ui';

interface Props {
	menu: Menu;
	type: DishType;
	item?: Item;
}

export const ItemEditor = ({ menu, type, item }: Props) => {
	const { setModal, dishes, save } = useBoard();

	const [kind, setKind] = useState(type);
	const [selected, setSelected] = useState(item?.dishId);

	const options = dishes.filter((dish) => dish.type === kind);
	const dishId = selected ?? options[0]?.id;
	const occupied = menu.items.some((entry) => entry.type === kind && entry.id !== item?.id);

	return (
		<Dialog
			title={item ? 'Изменить блюдо' : 'Добавить блюдо'}
			submit={item ? 'Сохранить' : 'Добавить'}
			close={() => setModal(null)}
			disabled={occupied || !dishId}
			save={() =>
				item
					? save(`items/${item.id}`, 'PATCH', { dishId, expected: item })
					: save(`menus/${menu.id}/items`, 'POST', { dishId })
			}
			remove={item && (() => save(`items/${item.id}`, 'DELETE', { expected: item }))}
		>
			<label>
				Тип блюда
				<select
					value={kind}
					onChange={(event) => {
						setKind(event.target.value as DishType);
						setSelected(undefined);
					}}
				>
					<DishTypes />
				</select>
			</label>

			<label>
				Блюдо
				<select value={dishId} onChange={(event) => setSelected(event.target.value)}>
					{options.map((dish) => (
						<option key={dish.id} value={dish.id}>
							{dish.name}
						</option>
					))}
				</select>
			</label>

			{occupied && (
				<span className="danger" role="alert">
					В меню уже есть блюдо этого типа
				</span>
			)}
		</Dialog>
	);
};
