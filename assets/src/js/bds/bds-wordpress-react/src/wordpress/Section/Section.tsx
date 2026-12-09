import { Collapsible } from '@ark-ui/react/collapsible';
import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { SectionHeader, type SectionHeaderProps } from '../SectionHeader';
import styles from './Section.module.css';

export const SECTION_PADDINGS = [ 'none', 'lg', 'md' ] as const;

export type SectionPadding = ( typeof SECTION_PADDINGS )[ number ];

const PADDING_CLASS: Record< SectionPadding, string | undefined > = {
	none: styles.contentNone,
	lg: styles.contentLg,
	md: styles.contentMd,
};

export interface SectionProps extends Omit<
	HTMLAttributes< HTMLElement >,
	'title'
> {
	children: ReactNode;
	padding?: SectionPadding;
	header?: ReactNode | false;
	title?: SectionHeaderProps[ 'title' ];
	iconLeading?: SectionHeaderProps[ 'iconLeading' ];
	infoTip?: SectionHeaderProps[ 'infoTip' ];
	action?: SectionHeaderProps[ 'action' ];
	collapsible?: SectionHeaderProps[ 'collapsible' ];
	defaultOpen?: boolean;
	open?: boolean;
	onOpenChange?: ( open: boolean ) => void;
}

export function Section( {
	children,
	padding = 'none',
	header,
	title,
	iconLeading,
	infoTip,
	action,
	collapsible = false,
	defaultOpen = true,
	open,
	onOpenChange,
	className,
	...rest
}: SectionProps ) {
	const showHeader =
		header !== false &&
		( header != null ||
			title != null ||
			iconLeading != null ||
			infoTip != null ||
			action != null ||
			collapsible );

	const headerNode =
		header === false
			? null
			: ( header ?? (
					<SectionHeader
						title={ title }
						iconLeading={ iconLeading }
						infoTip={ infoTip }
						action={ action }
						collapsible={ collapsible }
					/>
				) );

	const content = (
		<div className={ clsx( styles.content, PADDING_CLASS[ padding ] ) }>
			{ children }
		</div>
	);

	const body = collapsible ? (
		<Collapsible.Content>{ content }</Collapsible.Content>
	) : (
		content
	);

	const section = (
		<section { ...rest } className={ clsx( styles.section, className ) }>
			{ showHeader ? headerNode : null }
			{ body }
		</section>
	);

	if ( ! collapsible ) {
		return section;
	}

	return (
		<Collapsible.Root
			defaultOpen={ open === undefined ? defaultOpen : undefined }
			open={ open }
			onOpenChange={ ( details ) => onOpenChange?.( details.open ) }
		>
			{ section }
		</Collapsible.Root>
	);
}
