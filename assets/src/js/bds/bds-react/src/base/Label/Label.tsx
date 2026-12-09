import clsx from 'clsx';
import type { LabelHTMLAttributes, ReactNode } from 'react';

import styles from './Label.module.css';

export interface LabelProps extends LabelHTMLAttributes< HTMLLabelElement > {
	children: ReactNode;
	required?: boolean;
	subLabel?: ReactNode;
	icon?: ReactNode;
}

export function Label( {
	children,
	required = false,
	subLabel,
	icon,
	className,
	...rest
}: LabelProps ) {
	const text = (
		<>
			{ children }
			{ required ? (
				<span className={ styles.required } aria-hidden="true">
					*
				</span>
			) : null }
			{ subLabel ? (
				<span className={ styles.subLabel }>{ subLabel }</span>
			) : null }
		</>
	);

	if ( ! icon ) {
		return (
			<label { ...rest } className={ clsx( styles.label, className ) }>
				<span className={ styles.group }>{ text }</span>
			</label>
		);
	}

	return (
		<span className={ clsx( styles.label, className ) }>
			<label { ...rest } className={ styles.group }>
				{ text }
			</label>
			<span className={ styles.icon }>{ icon }</span>
		</span>
	);
}
