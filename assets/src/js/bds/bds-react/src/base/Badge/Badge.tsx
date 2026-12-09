import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './Badge.module.css';

export const BADGE_SIZES = [ 'sm', 'md' ] as const;

export type BadgeSize = ( typeof BADGE_SIZES )[ number ];

export const BADGE_COLORS = [
	'gray',
	'blue',
	'green',
	'orange',
	'red',
	'transparent',
] as const;

export type BadgeColor = ( typeof BADGE_COLORS )[ number ];

export const BADGE_RADII = [ 'rounded', 'pill' ] as const;

export type BadgeRadius = ( typeof BADGE_RADII )[ number ];

const SIZE_CLASS: Record< BadgeSize, string | undefined > = {
	sm: styles.sizeSm,
	md: styles.sizeMd,
};

const COLOR_CLASS: Record< BadgeColor, string | undefined > = {
	gray: styles.colorGray,
	blue: styles.colorBlue,
	green: styles.colorGreen,
	orange: styles.colorOrange,
	red: styles.colorRed,
	transparent: styles.colorTransparent,
};

export interface BadgeProps extends HTMLAttributes< HTMLSpanElement > {
	size?: BadgeSize;
	color?: BadgeColor;
	radius?: BadgeRadius;
	stroke?: boolean;
	statusLeading?: ReactNode;
	iconLeading?: ReactNode;
	iconTrailing?: ReactNode;
	avatar?: ReactNode;
	children?: ReactNode;
}

export function Badge( {
	size = 'md',
	color = 'gray',
	radius = 'rounded',
	stroke = true,
	statusLeading,
	iconLeading,
	iconTrailing,
	avatar,
	children,
	className,
	...rest
}: BadgeProps ) {
	const showStroke = stroke || color === 'transparent';

	return (
		<span
			{ ...rest }
			className={ clsx(
				styles.badge,
				SIZE_CLASS[ size ],
				COLOR_CLASS[ color ],
				radius === 'pill' && styles.radiusPill,
				showStroke && styles.stroke,
				className
			) }
		>
			{ statusLeading ? (
				<span className={ styles.statusLeading }>
					{ statusLeading }
				</span>
			) : null }
			{ avatar ? (
				<span className={ styles.avatar }>{ avatar }</span>
			) : null }
			{ iconLeading ? (
				<span className={ styles.icon } aria-hidden="true">
					{ iconLeading }
				</span>
			) : null }
			<span className={ styles.label }>{ children }</span>
			{ iconTrailing ? (
				<span className={ styles.icon } aria-hidden="true">
					{ iconTrailing }
				</span>
			) : null }
		</span>
	);
}
