import { DAYS } from '@trvp/shared';
import { DAY_NAMES } from '@/entities/menu';
import { useBoard } from '@/entities/board';
import { Icon } from '@/shared/ui';
import { MenuCard } from './MenuCard';
import styles from './MenuBoard.module.css';

export const MenuBoard = () => {
	const { menus, setModal } = useBoard();
	const byDay = Object.groupBy(menus, (menu) => menu.dayOfWeek);

	return (
		<main
			className={styles.board}
			data-board
			onScroll={({ currentTarget }) =>
				currentTarget.querySelector<HTMLElement>(':popover-open:not(:empty)')?.hidePopover()
			}
		>
			<div className={styles.headings}>
				{DAYS.map((day) => (
					<header key={day}>
						<h2>{DAY_NAMES[day]}</h2>
						<small>{byDay[day]?.length ?? 0}</small>
					</header>
				))}
			</div>

			{DAYS.map((day) => (
				<section key={day} className={styles.day}>
					{byDay[day]?.map((menu) => (
						<MenuCard menu={menu} key={menu.id} />
					))}

					<button className={styles.add} onClick={() => setModal({ kind: 'menu', day })}>
						<Icon name="plus" size={16} />
						Добавить вариант
					</button>
				</section>
			))}
		</main>
	);
};
