import { createContext, useContext } from 'react';
import type { Day, Dish, DishType, Item, Menu } from '@trvp/shared';

export type Modal =
	| { kind: 'menu'; day: Day; menu?: Menu }
	| { kind: 'delete'; menu: Menu }
	| { kind: 'dish'; type?: DishType }
	| { kind: 'item'; menu: Menu; type: DishType; item?: Item };

export interface Board {
	menus: Menu[];
	dishes: Dish[];
	setModal: (modal: Modal | null) => void;
	save: <T = void>(path: string, method: 'POST' | 'PATCH' | 'DELETE', body?: unknown) => Promise<T>;
	showError: () => void;
}

export const BoardContext = createContext<Board | null>(null);

export const useBoard = () => {
	return useContext(BoardContext)!;
};
