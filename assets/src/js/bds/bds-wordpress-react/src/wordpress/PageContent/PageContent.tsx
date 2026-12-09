import clsx from 'clsx';
import type { FC, HTMLAttributes, ReactNode } from 'react';

import type {
	PageShellGap,
	PageShellPadding,
} from '../layoutShell/layoutShell';
import styles from './PageContent.module.css';

export { PAGE_SHELL_GAP, PAGE_SHELL_PADDING } from '../layoutShell/layoutShell';
export type { PageShellGap, PageShellPadding };

export interface PageContentProps extends HTMLAttributes< HTMLDivElement > {
	children?: ReactNode;
	padding?: PageShellPadding;
	paddingTop?: PageShellPadding;
}

export interface PageContentRegionProps extends HTMLAttributes< HTMLDivElement > {
	children?: ReactNode;
	gap?: PageShellGap;
}

export function PageContentMain( {
	children,
	className,
	gap = 'default',
	...rest
}: PageContentRegionProps ) {
	return (
		<div
			className={ clsx(
				styles.main,
				gap === 'none' && styles.mainGapNone,
				className
			) }
			{ ...rest }
		>
			{ children }
		</div>
	);
}

export function PageContentSidebar( {
	children,
	className,
	gap = 'default',
	...rest
}: PageContentRegionProps ) {
	return (
		<div
			className={ clsx(
				styles.sidebar,
				gap === 'none' && styles.sidebarGapNone,
				className
			) }
			{ ...rest }
		>
			{ children }
		</div>
	);
}

export interface PageContentComponent extends FC< PageContentProps > {
	Main: typeof PageContentMain;
	Sidebar: typeof PageContentSidebar;
}

export const PageContent = ( ( {
	children,
	className,
	padding = 'default',
	paddingTop = 'default',
	...rest
}: PageContentProps ) => {
	return (
		<div className={ styles.container }>
			<div
				className={ clsx(
					styles.content,
					padding === 'none' && styles.contentPaddingNone,
					paddingTop === 'none' && styles.contentPaddingTopNone,
					className
				) }
				{ ...rest }
			>
				{ children }
			</div>
		</div>
	);
} ) as PageContentComponent;

PageContent.Main = PageContentMain;
PageContent.Sidebar = PageContentSidebar;
