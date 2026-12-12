import type { MouseEventHandler } from 'react';
import { Icon } from './Icon';
import styles from './IconButton.module.css';

interface Props {
	icon: string;
	label: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	popoverTarget?: string;
	disabled?: boolean;
}

export const IconButton = ({ icon, label, ...props }: Props) => {
	return (
		<button className={styles.button} type="button" title={label} {...props}>
			<Icon name={icon} />
		</button>
	);
};
