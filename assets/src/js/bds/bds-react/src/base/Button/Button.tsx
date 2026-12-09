import clsx from 'clsx';
import { LoaderCircle } from 'lucide-react';
import {
	forwardRef,
	type AnchorHTMLAttributes,
	type ButtonHTMLAttributes,
	type ForwardedRef,
	type MouseEvent,
	type ReactElement,
	type ReactNode,
	type RefAttributes,
} from 'react';

import { linkRel, useRouterLink } from '../router/RouterProvider';
import styles from './Button.module.css';

export const BUTTON_TYPES = [
	'primary',
	'secondary',
	'outline',
	'ghost',
	'negative',
] as const;

export type ButtonType = ( typeof BUTTON_TYPES )[ number ];

export const BUTTON_SIZES = [ 'xs', 'sm', 'md', 'lg' ] as const;

export type ButtonSize = ( typeof BUTTON_SIZES )[ number ];

interface ButtonOwnProps {
	variant?: ButtonType;
	size?: ButtonSize;
	iconLeading?: ReactNode;
	iconTrailing?: ReactNode;
	children?: ReactNode;
	disabled?: boolean | undefined;
	loading?: boolean;
	loadingAriaLabel?: string;
}

export interface ButtonAsButtonProps
	extends
		ButtonOwnProps,
		Omit< ButtonHTMLAttributes< HTMLButtonElement >, 'type' | 'disabled' > {
	href?: never;
	nativeType?: ButtonHTMLAttributes< HTMLButtonElement >[ 'type' ];
}

export interface ButtonAsLinkProps
	extends
		ButtonOwnProps,
		Omit< AnchorHTMLAttributes< HTMLAnchorElement >, 'href' | 'type' > {
	href: string;
	nativeType?: never;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function loadingAccessibleName(
	loadingAriaLabel: string | undefined,
	ariaLabel: string | undefined,
	children: ReactNode
): string | undefined {
	if ( loadingAriaLabel != null && loadingAriaLabel !== '' ) {
		return loadingAriaLabel;
	}
	if ( ariaLabel != null && ariaLabel !== '' ) {
		return ariaLabel;
	}
	if ( typeof children === 'string' || typeof children === 'number' ) {
		return String( children );
	}
	return undefined;
}

interface ButtonLinkProps extends Omit<
	ButtonAsLinkProps,
	keyof ButtonOwnProps | 'nativeType'
> {
	inert: boolean;
	className: string;
	ariaLabel: string | undefined;
	loading: boolean;
	children: ReactNode;
}

const ButtonLink = forwardRef< HTMLAnchorElement, ButtonLinkProps >(
	function ButtonLink(
		{
			href,
			inert,
			className,
			ariaLabel,
			loading,
			onClick,
			target,
			rel,
			children,
			...rest
		},
		ref
	) {
		const router = useRouterLink( href, onClick );
		const resolvedRel = linkRel( target, rel );
		const shared = {
			...rest,
			className,
			...( target != null ? { target } : {} ),
			...( resolvedRel != null ? { rel: resolvedRel } : {} ),
			...( loading ? { 'aria-busy': true } : {} ),
			...( ariaLabel != null ? { 'aria-label': ariaLabel } : {} ),
		};
		if ( inert ) {
			return (
				<a
					{ ...shared }
					ref={ ref }
					aria-disabled="true"
					tabIndex={ -1 }
				>
					{ children }
				</a>
			);
		}
		return (
			<a
				{ ...shared }
				ref={ ref }
				href={ router.href ?? href }
				onClick={ router.onClick }
			>
				{ children }
			</a>
		);
	}
);

function ButtonImpl(
	props: ButtonProps,
	ref: ForwardedRef< HTMLButtonElement | HTMLAnchorElement >
) {
	const {
		variant = 'primary',
		size = 'md',
		iconLeading,
		iconTrailing,
		children,
		className,
		loading = false,
		loadingAriaLabel,
		disabled,
		'aria-label': ariaLabel,
	} = props;

	const resolvedAriaLabel = loading
		? loadingAccessibleName( loadingAriaLabel, ariaLabel, children )
		: ariaLabel;

	const classes = clsx(
		styles.button,
		styles[ size ],
		styles[ variant ],
		loading && styles.loading,
		className
	);

	const content = (
		<>
			{ loading ? (
				<span
					className={ clsx( styles.icon, styles.spinner ) }
					aria-hidden="true"
				>
					<LoaderCircle />
				</span>
			) : null }
			<span
				className={ clsx(
					styles.content,
					loading && styles.contentHidden
				) }
			>
				{ iconLeading ? (
					<span className={ styles.icon } aria-hidden="true">
						{ iconLeading }
					</span>
				) : null }
				{ children != null ? (
					<span className={ styles.label }>{ children }</span>
				) : null }
				{ iconTrailing ? (
					<span className={ styles.icon } aria-hidden="true">
						{ iconTrailing }
					</span>
				) : null }
			</span>
		</>
	);

	if ( props.href !== undefined ) {
		const {
			variant: _variant,
			size: _size,
			iconLeading: _iconLeading,
			iconTrailing: _iconTrailing,
			children: _children,
			className: _className,
			loading: _loading,
			loadingAriaLabel: _loadingAriaLabel,
			disabled: _disabled,
			'aria-label': _ariaLabel,
			nativeType: _nativeType,
			...anchorRest
		} = props;
		return (
			<ButtonLink
				{ ...anchorRest }
				ref={ ref as ForwardedRef< HTMLAnchorElement > }
				inert={ Boolean( disabled || loading ) }
				className={ classes }
				ariaLabel={ resolvedAriaLabel }
				loading={ loading }
			>
				{ content }
			</ButtonLink>
		);
	}

	const {
		variant: _variant,
		size: _size,
		iconLeading: _iconLeading,
		iconTrailing: _iconTrailing,
		children: _children,
		className: _className,
		loading: _loading,
		loadingAriaLabel: _loadingAriaLabel,
		disabled: _disabled,
		'aria-label': _ariaLabel,
		nativeType = 'button',
		onClick,
		href: _href,
		...buttonRest
	} = props;

	const handleClick = ( event: MouseEvent< HTMLButtonElement > ) => {
		if ( loading ) {
			event.preventDefault();
			return;
		}
		onClick?.( event );
	};

	return (
		<button
			{ ...buttonRest }
			ref={ ref as ForwardedRef< HTMLButtonElement > }
			type={ nativeType }
			disabled={ Boolean( disabled || loading ) }
			onClick={ handleClick }
			className={ classes }
			{ ...( loading ? { 'aria-busy': true } : {} ) }
			{ ...( resolvedAriaLabel != null
				? { 'aria-label': resolvedAriaLabel }
				: {} ) }
		>
			{ content }
		</button>
	);
}

export interface ButtonComponent {
	(
		props: ButtonAsLinkProps & RefAttributes< HTMLAnchorElement >
	): ReactElement | null;
	(
		props: ButtonAsButtonProps & RefAttributes< HTMLButtonElement >
	): ReactElement | null;
	(
		props:
			| ( ButtonAsLinkProps & RefAttributes< HTMLAnchorElement > )
			| ( ButtonAsButtonProps & RefAttributes< HTMLButtonElement > )
	): ReactElement | null;
	displayName?: string;
}

export const Button = forwardRef( function Button(
	props: ButtonProps,
	ref: ForwardedRef< HTMLButtonElement | HTMLAnchorElement >
) {
	return ButtonImpl( props, ref );
} ) as ButtonComponent;
