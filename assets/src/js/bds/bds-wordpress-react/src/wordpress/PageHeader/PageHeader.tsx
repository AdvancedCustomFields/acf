import clsx from 'clsx';
import { createElement, type HTMLAttributes, type ReactNode } from 'react';

import { ButtonGroup } from '@wpengine/bds-react/base/ButtonGroup';
import styles from './PageHeader.module.css';

export const PAGE_HEADER_HEADING_LEVELS = [ 1, 2, 3 ] as const;
export type PageHeaderHeadingLevel =
	( typeof PAGE_HEADER_HEADING_LEVELS )[ number ];

export interface PageHeaderProps extends Omit<
	HTMLAttributes< HTMLElement >,
	'title'
> {
	title: ReactNode;
	actions?: ReactNode;
	badge?: ReactNode;
	navigation?: ReactNode;
	headingLevel?: PageHeaderHeadingLevel;
}

export function PageHeader( {
	title,
	actions,
	badge,
	navigation,
	headingLevel = 1,
	className,
	...rest
}: PageHeaderProps ) {
	const hasNavigation =
		navigation !== undefined && navigation !== null && navigation !== false;

	return (
		<header { ...rest } className={ clsx( styles.header, className ) }>
			<div className={ styles.content }>
				<div className={ styles.titleContainer }>
					{ createElement(
						`h${ headingLevel }`,
						{ className: styles.title },
						title
					) }
					{ badge ? (
						<div className={ styles.badge }>{ badge }</div>
					) : null }
				</div>
				{ actions ? (
					<ButtonGroup className={ styles.actions }>
						{ actions }
					</ButtonGroup>
				) : null }
			</div>
			{ hasNavigation ? (
				<div className={ styles.navigation }>{ navigation }</div>
			) : null }
		</header>
	);
}
