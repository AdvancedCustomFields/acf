import { Collapsible, useCollapsibleContext } from '@ark-ui/react/collapsible';
import clsx from 'clsx';
import { ChevronUp, Info, Puzzle } from 'lucide-react';
import { createElement, type HTMLAttributes, type ReactNode } from 'react';

import { InteractiveIcon } from '@wpengine/bds-react/base/InteractiveIcon';
import { Tooltip } from '@wpengine/bds-react/base/Tooltip';
import styles from './SectionHeader.module.css';

export interface SectionHeaderProps extends Omit<
	HTMLAttributes< HTMLDivElement >,
	'title'
> {
	title?: ReactNode;
	secondaryText?: ReactNode;
	iconLeading?: ReactNode;
	infoTip?: ReactNode;
	action?: ReactNode;
	collapsible?: boolean;
	toggleLabel?: string;
}

function CollapsibleTitle( { children }: { children: ReactNode } ) {
	const api = useCollapsibleContext();
	return (
		<label
			htmlFor={ api.getTriggerProps().id }
			className={ styles.titleLabel }
		>
			{ children }
		</label>
	);
}

export function SectionHeader( {
	title,
	secondaryText,
	iconLeading = <Puzzle aria-hidden />,
	infoTip,
	action,
	collapsible = false,
	toggleLabel,
	className,
	...rest
}: SectionHeaderProps ) {
	const resolvedToggleLabel =
		toggleLabel ??
		( typeof title === 'string' && title !== ''
			? title
			: 'Toggle section' );
	const titleContent = collapsible ? (
		<CollapsibleTitle>{ title }</CollapsibleTitle>
	) : (
		title
	);

	return (
		<div
			{ ...rest }
			className={ clsx(
				styles.header,
				collapsible && styles.collapsible,
				className
			) }
		>
			<div className={ styles.main }>
				<div className={ styles.inner }>
					<div className={ styles.titleStack }>
						<div className={ styles.titleGroup }>
							{ iconLeading ? (
								<span
									className={ styles.icon }
									aria-hidden="true"
								>
									{ iconLeading }
								</span>
							) : null }
							{ title != null && title !== ''
								? createElement(
										'h2',
										{ className: styles.title },
										titleContent
									)
								: null }
						</div>
						{ secondaryText != null && secondaryText !== '' ? (
							<div className={ styles.secondaryText }>
								{ secondaryText }
							</div>
						) : null }
					</div>
					{ infoTip ? (
						<Tooltip content={ infoTip } arrow="bottom-center">
							<InteractiveIcon
								icon={ <Info /> }
								label="More information"
								size="sm"
							/>
						</Tooltip>
					) : null }
				</div>
				{ action ? (
					<div className={ styles.action }>{ action }</div>
				) : null }
			</div>
			{ collapsible ? (
				<Collapsible.Trigger asChild>
					<button
						type="button"
						className={ styles.toggle }
						aria-label={ resolvedToggleLabel }
					>
						<span
							className={ styles.toggleIcon }
							aria-hidden="true"
						>
							<ChevronUp />
						</span>
					</button>
				</Collapsible.Trigger>
			) : null }
		</div>
	);
}
