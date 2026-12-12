import { useState } from 'react';
import type { Modal } from '@/entities/board';
import { DishCatalog } from '@/widgets/DishCatalog';
import { MenuBoard } from '@/widgets/MenuBoard';
import { MenuEditor, DeleteMenu } from '@/features/menu-editor';
import { DishEditor } from '@/features/dish-editor';
import { ItemEditor } from '@/features/menu-item-editor';
import { DishDragProvider } from '@/features/dish-transfer';
import { Icon, IconButton } from '@/shared/ui';
import { BoardProvider } from './providers/BoardProvider';
import styles from './App.module.css';

const scroll = (direction: number, pointerClick: boolean) => {
	const board = document.querySelector<HTMLElement>('[data-board]')!;

	board.scrollBy({
		left: direction * (board.querySelector('section')!.offsetWidth + 16),
		behavior: pointerClick ? 'smooth' : 'instant',
	});
};

export const App = () => {
	const [catalog, setCatalog] = useState(false);
	const [modal, setModal] = useState<Modal | null>(null);

	return (
		<BoardProvider setModal={setModal}>
			<DishDragProvider>
				<div className={styles.workspace}>
					<div className={styles.sheet}>
						<header className={styles.toolbar}>
							<h1>Меню недели</h1>

							<nav>
								<IconButton
									icon="chevron-left"
									label="Предыдущий день"
									onClick={(e) => scroll(-1, e.detail > 0)}
								/>
								<IconButton
									icon="chevron-right"
									label="Следующий день"
									onClick={(e) => scroll(1, e.detail > 0)}
								/>
							</nav>

							<button className={styles.catalogButton} onClick={() => setCatalog(!catalog)}>
								<Icon name="book-open" />
								Справочник
							</button>

							<button className="primary" onClick={() => setModal({ kind: 'menu', day: 'mon' })}>
								<Icon name="plus" />
								Создать вариант
							</button>
						</header>

						<MenuBoard />
					</div>

					<DishCatalog visible={catalog} close={() => setCatalog(false)} />
				</div>
			</DishDragProvider>

			{modal?.kind === 'menu' && <MenuEditor {...modal} />}
			{modal?.kind === 'delete' && <DeleteMenu menu={modal.menu} />}
			{modal?.kind === 'dish' && <DishEditor {...modal} />}
			{modal?.kind === 'item' && <ItemEditor {...modal} />}
		</BoardProvider>
	);
};
