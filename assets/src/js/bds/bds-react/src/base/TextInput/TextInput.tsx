import clsx from 'clsx';
import {
	forwardRef,
	useId,
	type InputHTMLAttributes,
	type ReactNode,
} from 'react';

import { HintText } from '../HintText';
import { Label } from '../Label';
import styles from './TextInput.module.css';

export const TEXT_INPUT_SIZES = [ 'sm', 'md', 'lg' ] as const;

export type TextInputSize = ( typeof TEXT_INPUT_SIZES )[ number ];

export interface TextInputProps extends Omit<
	InputHTMLAttributes< HTMLInputElement >,
	'size' | 'prefix'
> {
	label?: ReactNode;
	subLabel?: ReactNode;
	labelIcon?: ReactNode;
	hint?: ReactNode;
	size?: TextInputSize;
	invalid?: boolean;
	prefix?: ReactNode;
	suffix?: ReactNode;
	iconLeading?: ReactNode;
	iconTrailing?: ReactNode;
	fieldClassName?: string;
}

export const TextInput = forwardRef< HTMLInputElement, TextInputProps >(
	function TextInput(
		{
			label,
			subLabel,
			labelIcon,
			hint,
			size = 'md',
			invalid = false,
			prefix,
			suffix,
			iconLeading,
			iconTrailing,
			fieldClassName,
			className,
			id,
			required,
			'aria-describedby': describedBy,
			...rest
		},
		ref
	) {
		const generatedId = useId();
		const inputId = id ?? generatedId;
		const hintId = `${ inputId }-hint`;

		const describedByIds =
			[ hint ? hintId : null, describedBy ]
				.filter( Boolean )
				.join( ' ' ) || undefined;

		return (
			<div
				className={ clsx(
					styles.field,
					styles[ size ],
					invalid && styles.invalid,
					fieldClassName
				) }
			>
				{ label ? (
					<Label
						htmlFor={ inputId }
						required={ required ?? false }
						subLabel={ subLabel }
						icon={ labelIcon }
					>
						{ label }
					</Label>
				) : null }

				<div className={ styles.container }>
					{ prefix ? (
						<span className={ clsx( styles.affix, styles.prefix ) }>
							{ prefix }
						</span>
					) : null }

					<div className={ styles.inputContainer }>
						{ iconLeading ? (
							<span className={ styles.icon } aria-hidden="true">
								{ iconLeading }
							</span>
						) : null }
						<input
							{ ...rest }
							ref={ ref }
							id={ inputId }
							required={ required }
							aria-invalid={ invalid || undefined }
							aria-describedby={ describedByIds }
							className={ clsx( styles.input, className ) }
						/>
						{ iconTrailing ? (
							<span className={ styles.icon } aria-hidden="true">
								{ iconTrailing }
							</span>
						) : null }
					</div>

					{ suffix ? (
						<span className={ clsx( styles.affix, styles.suffix ) }>
							{ suffix }
						</span>
					) : null }
				</div>

				{ hint ? (
					<HintText id={ hintId } size="sm">
						{ hint }
					</HintText>
				) : null }
			</div>
		);
	}
);
