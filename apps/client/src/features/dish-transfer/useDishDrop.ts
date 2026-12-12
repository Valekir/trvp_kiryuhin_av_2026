import { useContext, type DragEvent } from 'react';
import type { DishType, Item } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { DishDragContext } from './DishDragProvider';

export const useDishDrop = (menuId: string, type: DishType, target?: Item) => {
	const { source, setSource } = useContext(DishDragContext)!;
	const { save, showError } = useBoard();

	if (!source || source.dish.type !== type) {
		return;
	}

	const { item, dish } = source;

	if (item?.menuId === menuId || (!item && target?.dishId === dish.id)) {
		return;
	}

	const transfer = () => {
		if (item) {
			return target
				? save(`items/${item.id}/swap`, 'POST', { itemId: target.id, expected: item, other: target })
				: save(`items/${item.id}/move`, 'POST', { menuId, expected: item });
		}

		return target
			? save(`items/${target.id}`, 'PATCH', { dishId: dish.id, expected: target })
			: save(`menus/${menuId}/items`, 'POST', { dishId: dish.id });
	};

	return {
		'data-can-drop': true,

		onDragOver: (event: DragEvent<HTMLButtonElement>) => {
			event.preventDefault();
			event.dataTransfer.dropEffect = item ? 'move' : 'copy';
			event.currentTarget.dataset.dropActive = '';
		},

		onDragLeave: (event: DragEvent<HTMLButtonElement>) => {
			delete event.currentTarget.dataset.dropActive;
		},

		onDrop: (event: DragEvent<HTMLButtonElement>) => {
			event.preventDefault();
			delete event.currentTarget.dataset.dropActive;
			setSource(undefined);

			if (event.dataTransfer.getData('application/x-menu-dish') === dish.id) {
				transfer().catch(showError);
			}
		},
	};
};
