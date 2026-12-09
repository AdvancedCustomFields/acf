import clsx from 'clsx';
import { LoaderCircle } from 'lucide-react';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

import styles from './InteractiveIcon.module.css';

export const INTERACTIVE_ICON_TYPES = [ 'secondary', 'accent' ] as const;

export type InteractiveIconType = ( typeof INTERACTIVE_ICON_TYPES )[ number ];

export const INTERACTIVE_ICON_SIZES = [ 'sm', 'md', 'lg' ] as const;

export type InteractiveIconSize = ( typeof INTERACTIVE_ICON_SIZES )[ number ];

export interface InteractiveIconProps extends Omit<
	ButtonHTMLAttributes< HTMLButtonElement >,
	'type' | 'children' | 'aria-label'
> {
	icon: ReactNode;
	label: string;
	variant?: InteractiveIconType;
	size?: InteractiveIconSize;
	loading?: boolean;
	loadingAriaLabel?: string;
	nativeType?: ButtonHTMLAttributes< HTMLButtonElement >[ 'type' ];
}

export const InteractiveIcon = forwardRef<
	HTMLButtonElement,
	InteractiveIconProps
>( function InteractiveIcon(
	{
		icon,
		label,
		variant = 'secondary',
		size = 'md',
		loading = false,
		loadingAriaLabel,
		nativeType = 'button',
		className,
		disabled,
		onClick,
		...rest
	},
	ref
) {
	const resolvedAriaLabel =
		loading && loadingAriaLabel != null && loadingAriaLabel !== ''
			? loadingAriaLabel
			: label;

	return (
		<button
			{ ...rest }
			ref={ ref }
			type={ nativeType }
			disabled={ Boolean( disabled || loading ) }
			onClick={ onClick }
			aria-label={ resolvedAriaLabel }
			className={ clsx(
				styles.button,
				styles[ size ],
				variant === 'accent' && styles.accent,
				loading && styles.loading,
				className
			) }
			{ ...( loading ? { 'aria-busy': true } : {} ) }
		>
			{ loading ? (
				<span
					className={ clsx( styles.icon, styles.spinner ) }
					aria-hidden="true"
				>
					<LoaderCircle />
				</span>
			) : null }
			<span
				className={ clsx( styles.icon, loading && styles.iconHidden ) }
				aria-hidden="true"
			>
				{ icon }
			</span>
		</button>
	);
} );
