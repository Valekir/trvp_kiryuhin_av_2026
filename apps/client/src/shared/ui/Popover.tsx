import { useState, type ReactNode } from 'react';
import styles from './Popover.module.css';

interface Props {
	id: string;
	children: ReactNode;
}

export const Popover = ({ id, children }: Props) => {
	const [open, setOpen] = useState(false);

	return (
		<div id={id} popover="auto" className={styles.popover} onToggle={(event) => setOpen(event.newState === 'open')}>
			{open && children}
		</div>
	);
};
