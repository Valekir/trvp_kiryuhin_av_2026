import { DAYS, type Menu, type Day } from '@trvp/shared';

export const DAY_NAMES: Record<Day, string> = {
	mon: 'Понедельник',
	tue: 'Вторник',
	wed: 'Среда',
	thu: 'Четверг',
	fri: 'Пятница',
	sat: 'Суббота',
	sun: 'Воскресенье',
};

export const sortMenus = (menus: Menu[]) => {
	return menus.toSorted(
		(a, b) =>
			DAYS.indexOf(a.dayOfWeek) - DAYS.indexOf(b.dayOfWeek) ||
			a.variant.length - b.variant.length ||
			a.variant.localeCompare(b.variant),
	);
};
