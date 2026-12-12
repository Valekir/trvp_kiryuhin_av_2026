import type { Menu } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { DAY_NAMES } from '@/entities/menu';
import { Dialog } from '@/shared/ui';

interface Props {
	menu: Menu;
}

export const DeleteMenu = ({ menu }: Props) => {
	const { setModal, save } = useBoard();

	return (
		<Dialog
			title="Удалить вариант?"
			close={() => setModal(null)}
			submit="Удалить"
			save={() => save('menus/' + menu.id, 'DELETE')}
		>
			<p>
				{DAY_NAMES[menu.dayOfWeek]}, вариант {menu.variant}. Состав меню будет удалён. Блюда останутся в
				справочнике.
			</p>
		</Dialog>
	);
};
