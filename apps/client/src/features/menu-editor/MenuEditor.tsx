import { useState } from 'react';
import { DAYS, validVariant, type Menu, type Day } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { DAY_NAMES } from '@/entities/menu';
import { Dialog } from '@/shared/ui';

interface Props {
	day: Day;
	menu?: Menu;
}

export const MenuEditor = ({ day, menu }: Props) => {
	const { menus, setModal, save } = useBoard();

	const [dayOfWeek, setDay] = useState(day);
	const [input, setInput] = useState(menu?.variant);

	const taken = new Set(menus.filter((m) => m.dayOfWeek === dayOfWeek && m.id !== menu?.id).map((m) => m.variant));
	let free = 1;

	while (taken.has(String(free))) {
		free++;
	}

	const variant = input ?? String(free);
	const invalid = !validVariant(variant);
	const duplicate = taken.has(variant);

	const saveMenu = async () => {
		const saved = await save<Menu>(menu ? 'menus/' + menu.id : 'menus', menu ? 'PATCH' : 'POST', {
			dayOfWeek,
			variant,
		});

		requestAnimationFrame(() =>
			document.getElementById(saved.id)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
		);
	};

	return (
		<Dialog
			title={menu ? 'Изменить вариант' : 'Новый вариант'}
			submit={menu ? 'Сохранить' : 'Создать'}
			close={() => setModal(null)}
			save={saveMenu}
			disabled={invalid || duplicate}
		>
			<label>
				День недели
				<select
					value={dayOfWeek}
					onChange={(e) => {
						setDay(e.target.value as Day);

						if (!menu) {
							setInput(undefined);
						}
					}}
				>
					{DAYS.map((d) => (
						<option key={d} value={d}>
							{DAY_NAMES[d]}
						</option>
					))}
				</select>
			</label>

			<label>
				Номер варианта
				<input required pattern="[1-9][0-9]*" value={variant} onChange={(e) => setInput(e.target.value)} />
				{invalid && <span className="danger">Введите целое число от 1 без ведущих нулей</span>}
				{duplicate && <span className="danger">На этот день уже есть вариант с таким номером</span>}
			</label>
		</Dialog>
	);
};
