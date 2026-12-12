import { useId } from 'react';
import { TYPES, type Menu } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { Icon, IconButton, Popover } from '@/shared/ui';
import { Slot } from './Slot';
import styles from './MenuCard.module.css';

interface Props {
	menu: Menu;
}

export const MenuCard = ({ menu }: Props) => {
	const { setModal } = useBoard();
	const actionsId = useId();

	return (
		<article id={menu.id} className={styles.card}>
			<header>
				<h3 title={`Вариант ${menu.variant}`}>Вариант {menu.variant}</h3>
				<IconButton icon="ellipsis" label="Действия с вариантом" popoverTarget={actionsId} />
			</header>

			<Popover id={actionsId}>
				<button autoFocus onClick={() => setModal({ kind: 'menu', day: menu.dayOfWeek, menu })}>
					<Icon name="pencil" />
					Изменить вариант
				</button>
				<button className="danger" onClick={() => setModal({ kind: 'delete', menu })}>
					<Icon name="trash-2" />
					Удалить вариант
				</button>
			</Popover>

			{TYPES.map((type) => (
				<Slot key={type} menu={menu} type={type} />
			))}
		</article>
	);
};
