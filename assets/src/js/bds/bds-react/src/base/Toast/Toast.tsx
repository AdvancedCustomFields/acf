import clsx from 'clsx';
import { CircleCheck, CircleX, Sparkles, TriangleAlert, X } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';

import { InteractiveIcon } from '../InteractiveIcon';
import styles from './Toast.module.css';

export const TOAST_TYPES = [
	'info',
	'neutral',
	'negative',
	'positive',
	'warning',
] as const;

export type ToastType = ( typeof TOAST_TYPES )[ number ];

const TYPE_ICON: Record< ToastType, ReactNode > = {
	info: <Sparkles />,
	neutral: <Sparkles />,
	negative: <CircleX />,
	positive: <CircleCheck />,
	warning: <TriangleAlert />,
};

const TYPE_ROLE: Record< ToastType, 'alert' | 'status' > = {
	info: 'status',
	neutral: 'status',
	negative: 'alert',
	positive: 'status',
	warning: 'status',
};

export interface ToastProps extends HTMLAttributes< HTMLDivElement > {
	type?: ToastType;
	title: string;
	children?: ReactNode;
	showIcon?: boolean;
	actions?: ReactNode;
	onDismiss?: () => void;
	dismissLabel?: string;
}

export function Toast( {
	type = 'info',
	title,
	children,
	showIcon = true,
	actions,
	onDismiss,
	dismissLabel = 'Dismiss',
	className,
	...rest
}: ToastProps ) {
	const titleOnly = ! children && ! actions;

	return (
		<div
			role={ TYPE_ROLE[ type ] }
			{ ...rest }
			className={ clsx(
				styles.toast,
				styles[ type ],
				titleOnly && styles.titleOnly,
				className
			) }
		>
			<div className={ styles.content }>
				{ showIcon ? (
					<span className={ styles.iconBox } aria-hidden="true">
						<span className={ styles.icon }>
							{ TYPE_ICON[ type ] }
						</span>
					</span>
				) : null }
				<div className={ styles.body }>
					<div className={ styles.copy }>
						<span className={ styles.title }>{ title }</span>
						{ children ? (
							<span className={ styles.message }>
								{ children }
							</span>
						) : null }
					</div>
					{ actions }
				</div>
			</div>
			{ onDismiss ? (
				<InteractiveIcon
					icon={ <X /> }
					label={ dismissLabel }
					size="sm"
					onClick={ onDismiss }
					className={ styles.close }
				/>
			) : null }
		</div>
	);
}
