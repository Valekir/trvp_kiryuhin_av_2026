import { useContext, type DragEvent } from 'react';
import { DishDragContext, type Source } from './DishDragProvider';

export const useDishDrag = (source?: Source) => {
	const { setSource } = useContext(DishDragContext)!;

	if (!source) {
		return;
	}

	return {
		draggable: true,

		onDragStart: (event: DragEvent<HTMLElement>) => {
			event.dataTransfer.effectAllowed = source.item ? 'move' : 'copy';
			event.dataTransfer.setData('application/x-menu-dish', source.dish.id);

			setSource(source);
		},

		onDragEnd: () => {
			document.querySelector('[data-drop-active]')?.removeAttribute('data-drop-active');
			setSource(undefined);
		},
	};
};
