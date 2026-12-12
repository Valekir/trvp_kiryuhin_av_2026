import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import styles from './Dialog.module.css';

interface Props {
	title: string;
	children: ReactNode;
	close: () => void;
	save: () => Promise<void>;
	remove?: () => Promise<void>;
	submit: string;
	disabled?: boolean;
}

export const Dialog = ({ title, children, close, save, remove, submit, disabled }: Props) => {
	const ref = useRef<HTMLDialogElement>(null);
	const [failed, setFailed] = useState(false);
	const [busy, setBusy] = useState(false);

	useLayoutEffect(() => {
		const dialog = ref.current!;

		dialog.showModal();

		return () => dialog.close();
	}, []);

	const run = async (action: () => Promise<void>) => {
		if (busy) {
			return;
		}

		setBusy(true);
		setFailed(false);

		try {
			await action();
			close();
		} catch {
			setFailed(true);
			setBusy(false);
		}
	};

	return createPortal(
		<dialog
			className={styles.dialog}
			ref={ref}
			onCancel={(e) => {
				e.preventDefault();

				if (!busy) {
					close();
				}
			}}
		>
			<form
				onSubmit={(event) => {
					event.preventDefault();

					if (!disabled) {
						run(save);
					}
				}}
				onChange={() => setFailed(false)}
			>
				<header>
					<h2>{title}</h2>
					<IconButton icon="x" label="Закрыть" onClick={close} disabled={busy} />
				</header>

				{children}

				{failed && (
					<p className="danger" role="alert">
						Не удалось сохранить изменения
					</p>
				)}

				<footer>
					{remove && (
						<button type="button" className="danger" onClick={() => run(remove)} disabled={busy}>
							Удалить
						</button>
					)}
					<button type="button" onClick={close} disabled={busy}>
						Отмена
					</button>
					<button className="primary" disabled={disabled || busy}>
						{busy ? 'Сохранение…' : submit}
					</button>
				</footer>
			</form>
		</dialog>,
		document.body,
	);
};
