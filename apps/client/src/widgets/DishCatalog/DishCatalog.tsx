import { useState } from 'react';
import { normalize, type DishType } from '@trvp/shared';
import { useBoard } from '@/entities/board';
import { DishTypes } from '@/entities/dish';
import { Icon, IconButton } from '@/shared/ui';
import { CatalogRow } from './CatalogRow';
import styles from './DishCatalog.module.css';

interface Props {
	visible: boolean;
	close: () => void;
}

export const DishCatalog = ({ visible, close }: Props) => {
	const { dishes, setModal } = useBoard();

	const [query, setQuery] = useState('');
	const [filter, setFilter] = useState<DishType | ''>('');

	const search = normalize(query);
	const results = dishes.filter((dish) => (!filter || dish.type === filter) && normalize(dish.name).includes(search));

	return (
		<aside className={styles.catalog} inert={!visible}>
			<header>
				<h2>Справочник</h2>
				<IconButton label="Закрыть справочник" icon="x" onClick={close} />
			</header>

			<input
				type="search"
				placeholder="Поиск по названию"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
			/>
			<select title="Тип блюда" value={filter} onChange={(e) => setFilter(e.target.value as DishType | '')}>
				<option value="">Все типы</option>
				<DishTypes />
			</select>
			<small>Перетащите блюдо в меню.</small>

			<div className={styles.catalogList}>
				{results.map((d) => (
					<CatalogRow key={d.id} dish={d} />
				))}
				{!results.length && <p>Блюда не найдены</p>}
			</div>

			<button className="primary" onClick={() => setModal({ kind: 'dish', type: filter || undefined })}>
				<Icon name="plus" />
				Новое блюдо
			</button>
		</aside>
	);
};
