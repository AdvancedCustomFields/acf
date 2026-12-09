import clsx from 'clsx';
import {
	forwardRef,
	useEffect,
	useId,
	useRef,
	type InputHTMLAttributes,
	type ReactNode,
} from 'react';

import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<
	InputHTMLAttributes< HTMLInputElement >,
	'type' | 'children'
> {
	label?: ReactNode;
	subLabel?: ReactNode;
	hint?: ReactNode;
	indeterminate?: boolean;
	wrapperClassName?: string;
}

export const Checkbox = forwardRef< HTMLInputElement, CheckboxProps >(
	function Checkbox(
		{
			label,
			subLabel,
			hint,
			indeterminate = false,
			wrapperClassName,
			className,
			id,
			...rest
		},
		ref
	) {
		const innerRef = useRef< HTMLInputElement >( null );
		const generatedId = useId();
		const inputId = id ?? generatedId;
		const hintId = `${ inputId }-hint`;

		useEffect( () => {
			if ( innerRef.current )
				innerRef.current.indeterminate = indeterminate;
		}, [ indeterminate ] );

		const setRefs = ( node: HTMLInputElement | null ) => {
			innerRef.current = node;
			if ( typeof ref === 'function' ) ref( node );
			else if ( ref ) ref.current = node;
		};

		const input = (
			<input
				{ ...rest }
				ref={ setRefs }
				id={ inputId }
				type="checkbox"
				aria-describedby={
					[ hint ? hintId : null, rest[ 'aria-describedby' ] ]
						.filter( Boolean )
						.join( ' ' ) || undefined
				}
				className={ clsx( styles.checkbox, className ) }
			/>
		);

		if ( ! label ) return input;

		return (
			<div className={ clsx( styles.wrapper, wrapperClassName ) }>
				{ input }
				<label className={ styles.labelText } htmlFor={ inputId }>
					{ subLabel ? (
						<span
							className={ clsx(
								styles.title,
								styles.titleGroup
							) }
						>
							{ label }{ ' ' }
							<span className={ styles.subLabel }>
								{ subLabel }
							</span>
						</span>
					) : (
						<span className={ styles.title }>{ label }</span>
					) }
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

export interface CheckboxGroupProps {
	label?: ReactNode;
	hint?: ReactNode;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	children: ReactNode;
	className?: string;
}

export function CheckboxGroup( {
	label,
	hint,
	'aria-label': ariaLabel,
	'aria-labelledby': labelledBy,
	children,
	className,
}: CheckboxGroupProps ) {
	let nameProps = {};
	if ( ! label && labelledBy ) {
		nameProps = { 'aria-labelledby': labelledBy };
	} else if ( ! label && ariaLabel ) {
		nameProps = { 'aria-label': ariaLabel };
	}

	return (
		<fieldset
			{ ...nameProps }
			className={ clsx( styles.group, className ) }
		>
			{ label ? (
				<legend className={ styles.groupLabel }>{ label }</legend>
			) : null }
			{ hint ? (
				<span className={ styles.groupHint }>{ hint }</span>
			) : null }
			<div className={ styles.groupItems }>{ children }</div>
		</fieldset>
	);
}
