import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './HintText.module.css';

export const HINT_TEXT_SIZES = [ 'sm', 'md' ] as const;

export type HintTextSize = ( typeof HINT_TEXT_SIZES )[ number ];

export interface HintTextProps extends HTMLAttributes< HTMLSpanElement > {
	children: ReactNode;
	size?: HintTextSize;
}

export function HintText( {
	children,
	size = 'md',
	className,
	...rest
}: HintTextProps ) {
	return (
		<span
			{ ...rest }
			className={ clsx( styles.hint, styles[ size ], className ) }
		>
			{ children }
		</span>
	);
}
