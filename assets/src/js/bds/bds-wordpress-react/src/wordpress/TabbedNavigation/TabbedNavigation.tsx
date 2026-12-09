import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './TabbedNavigation.module.css';

export const TABBED_NAVIGATION_ATTRIBUTE = 'data-bds-tabbed-navigation';

export interface TabbedNavigationProps extends HTMLAttributes< HTMLDivElement > {
	children: ReactNode;
	secondaryContent?: ReactNode;
}

export function TabbedNavigation( {
	children,
	secondaryContent,
	className,
	...rest
}: TabbedNavigationProps ) {
	const hasSecondaryContent =
		secondaryContent !== undefined &&
		secondaryContent !== null &&
		secondaryContent !== false;

	return (
		<div
			{ ...rest }
			{ ...{ [ TABBED_NAVIGATION_ATTRIBUTE ]: '' } }
			className={ clsx( styles.bar, className ) }
		>
			{ children }
			{ hasSecondaryContent ? (
				<div className={ styles.secondary }>{ secondaryContent }</div>
			) : null }
		</div>
	);
}
