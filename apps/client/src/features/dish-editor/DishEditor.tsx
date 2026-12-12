import { useState } from 'react';
import { TYPES, normalize, validName, type DishType } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { DishTypes } from '@/entities/dish';
import { Dialog } from '@/shared/ui';

export const DishEditor = ({ type = TYPES[0] }: { type?: DishType }) => {
	const { setModal, dishes, save } = useBoard();

	const [name, setName] = useState('');
	const [kind, setKind] = useState(type);

	const normalized = normalize(name);
	const duplicate = dishes.some((dish) => normalize(dish.name) === normalized);

	return (
		<Dialog
			title="Новое блюдо"
			submit="Добавить"
			close={() => setModal(null)}
			save={() => save('dishes', 'POST', { name, type: kind })}
			disabled={duplicate || !validName(name)}
		>
			<label>
				Тип блюда
				<select value={kind} onChange={(e) => setKind(e.target.value as DishType)}>
					<DishTypes />
				</select>
			</label>

			<label>
				Название
				<input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
				{duplicate && <span className="danger">Такое блюдо уже есть в справочнике</span>}
			</label>
		</Dialog>
	);
};
