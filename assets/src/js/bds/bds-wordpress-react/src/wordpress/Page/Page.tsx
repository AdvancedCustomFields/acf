import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './Page.module.css';

export interface PageProps extends HTMLAttributes< HTMLDivElement > {
	headerComponent?: ReactNode;
	tabs?: ReactNode;
	children?: ReactNode;
}

export function Page( {
	headerComponent,
	tabs,
	children,
	className,
	...rest
}: PageProps ) {
	return (
		<div className={ clsx( styles.page, className ) } { ...rest }>
			{ headerComponent }
			{ tabs }
			{ ! tabs ? children : null }
		</div>
	);
}
