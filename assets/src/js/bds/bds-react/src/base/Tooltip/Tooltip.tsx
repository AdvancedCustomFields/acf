import { Portal } from '@ark-ui/react/portal';
import { Tooltip as Ark } from '@ark-ui/react/tooltip';
import clsx from 'clsx';
import type { ReactElement, ReactNode } from 'react';

import styles from './Tooltip.module.css';

export const TOOLTIP_ARROWS = [
	'none',
	'bottom-left',
	'bottom-center',
	'bottom-right',
	'top-left',
	'top-center',
	'top-right',
	'left',
	'right',
] as const;

export type TooltipArrow = ( typeof TOOLTIP_ARROWS )[ number ];

export const TOOLTIP_APPEARANCES = [ 'default', 'subtle' ] as const;

export type TooltipAppearance = ( typeof TOOLTIP_APPEARANCES )[ number ];

export const TOOLTIP_PLACEMENTS = [
	'top',
	'top-start',
	'top-end',
	'bottom',
	'bottom-start',
	'bottom-end',
	'left',
	'right',
] as const;

export type TooltipPlacement = ( typeof TOOLTIP_PLACEMENTS )[ number ];

const ARROW_PLACEMENT: Record< TooltipArrow, TooltipPlacement > = {
	none: 'top',
	'bottom-left': 'top-start',
	'bottom-center': 'top',
	'bottom-right': 'top-end',
	'top-left': 'bottom-start',
	'top-center': 'bottom',
	'top-right': 'bottom-end',
	left: 'right',
	right: 'left',
};

export interface TooltipProps {
	content: ReactNode;
	children: ReactElement;
	arrow?: TooltipArrow;
	placement?: TooltipPlacement;
	appearance?: TooltipAppearance;
	openDelay?: number;
	closeDelay?: number;
	className?: string;
}

export function Tooltip( {
	content,
	children,
	arrow = 'none',
	placement,
	appearance = 'default',
	openDelay,
	closeDelay,
	className,
}: TooltipProps ) {
	const resolvedPlacement =
		arrow === 'none' && placement ? placement : ARROW_PLACEMENT[ arrow ];

	return (
		<Ark.Root
			positioning={ { placement: resolvedPlacement } }
			{ ...( openDelay === undefined ? {} : { openDelay } ) }
			{ ...( closeDelay === undefined ? {} : { closeDelay } ) }
		>
			<Ark.Trigger asChild>{ children }</Ark.Trigger>
			<Portal>
				<Ark.Positioner
					className={ styles.positioner }
					data-bds-tooltip-positioner=""
				>
					<Ark.Content
						className={ clsx(
							styles.content,
							styles[ appearance ],
							className
						) }
					>
						{ arrow === 'none' ? null : (
							<Ark.Arrow className={ styles.arrow }>
								<Ark.ArrowTip className={ styles.arrowTip } />
							</Ark.Arrow>
						) }
						{ content }
					</Ark.Content>
				</Ark.Positioner>
			</Portal>
		</Ark.Root>
	);
}
