import clsx from 'clsx';
import {
	forwardRef,
	useId,
	type InputHTMLAttributes,
	type ReactNode,
} from 'react';

import styles from './Switch.module.css';

export const SWITCH_SIZES = [ 'sm', 'md', 'lg' ] as const;

export type SwitchSize = ( typeof SWITCH_SIZES )[ number ];

export interface SwitchProps extends Omit<
	InputHTMLAttributes< HTMLInputElement >,
	'type' | 'size' | 'children'
> {
	label?: ReactNode;
	hint?: ReactNode;
	size?: SwitchSize;
	wrapperClassName?: string;
}

export const Switch = forwardRef< HTMLInputElement, SwitchProps >(
	function Switch(
		{ label, hint, size = 'md', wrapperClassName, className, id, ...rest },
		ref
	) {
		const generatedId = useId();
		const inputId = id ?? generatedId;
		const hintId = `${ inputId }-hint`;

		const input = (
			<input
				{ ...rest }
				ref={ ref }
				id={ inputId }
				type="checkbox"
				role="switch"
				aria-describedby={
					[ hint ? hintId : null, rest[ 'aria-describedby' ] ]
						.filter( Boolean )
						.join( ' ' ) || undefined
				}
				className={ clsx( styles.switch, styles[ size ], className ) }
			/>
		);

		if ( ! label ) return input;

		return (
			<div className={ clsx( styles.wrapper, wrapperClassName ) }>
				{ input }
				<label className={ styles.labelText } htmlFor={ inputId }>
					<span className={ styles.title }>{ label }</span>
					{ hint ? (
						<span className={ styles.hint } id={ hintId }>
							{ hint }
						</span>
					) : null }
				</label>
			</div>
		);
	}
);
