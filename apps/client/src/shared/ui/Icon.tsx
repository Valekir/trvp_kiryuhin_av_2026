import styles from './Icon.module.css';

interface Props {
	name: string;
	size?: number;
}

export const Icon = ({ name, size = 18 }: Props) => {
	return <span className={styles.icon} style={{ width: size, height: size, maskImage: `url(/${name}.svg)` }} />;
};
