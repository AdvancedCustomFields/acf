import clsx from 'clsx';
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';

import { useRouterLink } from '../router/RouterProvider';
import styles from './Link.module.css';

export const LINK_SIZES = [ 'sm', 'md', 'lg' ] as const;

export type LinkSize = ( typeof LINK_SIZES )[ number ];

export interface LinkProps extends AnchorHTMLAttributes< HTMLAnchorElement > {
	children: ReactNode;
	size?: LinkSize;
	iconLeading?: ReactNode;
	iconTrailing?: ReactNode;
	disabled?: boolean;
}

export const Link = forwardRef< HTMLAnchorElement, LinkProps >( function Link(
	{
		children,
		size = 'md',
		iconLeading,
		iconTrailing,
		disabled = false,
		href,
		className,
		onClick,
		...rest
	},
	ref
) {
	const router = useRouterLink( disabled ? undefined : href, onClick );
	const linkable = ! disabled && href !== undefined;
	const behaviour = linkable
		? { href: router.href ?? href, onClick: router.onClick }
		: {
				...( onClick ? { onClick } : {} ),
				...( disabled
					? { 'aria-disabled': true as const, tabIndex: -1 }
					: {} ),
			};

	return (
		<a
			{ ...rest }
			{ ...behaviour }
			ref={ ref }
			className={ clsx(
				styles.link,
				styles[ size ],
				disabled && styles.disabled,
				className
			) }
		>
			{ iconLeading ? (
				<span className={ styles.icon } aria-hidden="true">
					{ iconLeading }
				</span>
			) : null }
			{ children }
			{ iconTrailing ? (
				<span className={ styles.icon } aria-hidden="true">
					{ iconTrailing }
				</span>
			) : null }
		</a>
	);
} );
