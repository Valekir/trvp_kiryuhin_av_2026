import { useCallback, useEffect, useState, type ReactNode } from 'react';
import type { Dish, Menu } from '@trvp/shared';
import { BoardContext, type Board } from '@/entities/board';
import { sortMenus } from '@/entities/menu';
import { request } from '@/shared/api';
import { IconButton } from '@/shared/ui';
import styles from './BoardProvider.module.css';

interface Props {
	children: ReactNode;
	setModal: Board['setModal'];
}

export const BoardProvider = ({ children, setModal }: Props) => {
	const [data, setData] = useState<Pick<Board, 'menus' | 'dishes'>>();
	const [loadFailed, setLoadFailed] = useState(false);
	const [busy, setBusy] = useState(false);
	const [saveFailed, setSaveFailed] = useState(false);

	const load = useCallback(async (signal?: AbortSignal) => {
		try {
			const [menus, dishes] = await Promise.all([
				request<Menu[]>('menus', 'GET', undefined, signal),
				request<Dish[]>('dishes', 'GET', undefined, signal),
			]);

			setData({ menus: sortMenus(menus), dishes: dishes.sort((a, b) => a.name.localeCompare(b.name, 'ru')) });
		} catch {
			if (!signal?.aborted) {
				setLoadFailed(true);
			}
		}
	}, []);

	useEffect(() => {
		const controller = new AbortController();
		load(controller.signal);

		return () => controller.abort();
	}, [load]);

	useEffect(() => {
		if (saveFailed) {
			const timer = setTimeout(() => setSaveFailed(false), 5000);

			return () => clearTimeout(timer);
		}
	}, [saveFailed]);

	const save: Board['save'] = async <T,>(path: string, method: string, body?: unknown) => {
		setBusy(true);
		setSaveFailed(false);

		try {
			const result = await request<T>(path, method, body);
			await load();

			return result;
		} finally {
			setBusy(false);
		}
	};

	if (loadFailed) {
		return (
			<div className={styles.error}>
				Не удалось загрузить меню
				<button onClick={() => location.reload()}>Повторить</button>
			</div>
		);
	}

	if (!data) {
		return (
			<div className={styles.skeleton}>
				{[1, 2, 3, 4].map((i) => (
					<div key={i} />
				))}
			</div>
		);
	}

	return (
		<BoardContext value={{ ...data, setModal, save, showError: () => setSaveFailed(true) }}>
			<div inert={busy}>{children}</div>

			{saveFailed && (
				<div className={styles.snack} role="alert">
					Не удалось сохранить изменения
					<IconButton icon="x" label="Скрыть сообщение" onClick={() => setSaveFailed(false)} />
				</div>
			)}
		</BoardContext>
	);
};
