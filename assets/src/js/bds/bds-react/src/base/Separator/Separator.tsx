import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './Separator.module.css';

export const SEPARATOR_STYLES = [ 'default', 'subtle', 'accent' ] as const;

export type SeparatorStyle = ( typeof SEPARATOR_STYLES )[ number ];

export const SEPARATOR_TYPES = [
	'default',
	'label-center',
	'label-left',
	'filled',
] as const;

export type SeparatorType = ( typeof SEPARATOR_TYPES )[ number ];

export interface SeparatorProps extends Omit<
	HTMLAttributes< HTMLDivElement >,
	'style' | 'children'
> {
	appearance?: SeparatorStyle;
	type?: SeparatorType;
	children?: ReactNode;
}

export function Separator( {
	appearance = 'default',
	type = 'default',
	children,
	className,
	...rest
}: SeparatorProps ) {
	const appearanceClass = styles[ appearance ];

	if ( type === 'filled' ) {
		return (
			<div
				{ ...rest }
				role="separator"
				className={ clsx( styles.filled, appearanceClass, className ) }
			>
				{ children }
			</div>
		);
	}

	if ( children === undefined || children === null || children === false ) {
		return (
			<hr
				{ ...rest }
				className={ clsx(
					styles.separator,
					styles.line,
					appearanceClass,
					className
				) }
			/>
		);
	}

	const isLabelCenter = type === 'label-center';
	const isLabelLeft = type === 'label-left';

	return (
		<div
			{ ...rest }
			role="separator"
			className={ clsx( styles.separator, appearanceClass, className ) }
		>
			{ isLabelLeft ? null : <span className={ styles.line } /> }
			<span
				className={
					isLabelCenter || isLabelLeft ? styles.label : styles.slot
				}
			>
				{ children }
			</span>
			<span className={ styles.line } />
		</div>
	);
}
