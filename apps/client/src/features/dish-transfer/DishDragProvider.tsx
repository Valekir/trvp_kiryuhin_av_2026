import { createContext, useState, type ReactNode } from 'react';
import type { Dish, Item } from '@trvp/shared';

export interface Source {
	dish: Dish;
	item?: Item;
}

interface Props {
	children: ReactNode;
}

interface DragState {
	source?: Source;
	setSource: (source?: Source) => void;
}

export const DishDragContext = createContext<DragState | null>(null);

export const DishDragProvider = ({ children }: Props) => {
	const [source, setSource] = useState<Source>();

	return <DishDragContext value={{ source, setSource }}>{children}</DishDragContext>;
};
