import clsx from 'clsx';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import styles from './ButtonGroup.module.css';

export const BUTTON_GROUP_ORIENTATIONS = [ 'horizontal', 'vertical' ] as const;

export type ButtonGroupOrientation =
	( typeof BUTTON_GROUP_ORIENTATIONS )[ number ];

export interface ButtonGroupProps extends HTMLAttributes< HTMLDivElement > {
	children: ReactNode;
	orientation?: ButtonGroupOrientation;
}

export const ButtonGroup = forwardRef< HTMLDivElement, ButtonGroupProps >(
	function ButtonGroup(
		{ children, orientation = 'horizontal', className, ...rest },
		ref
	) {
		return (
			<div
				{ ...rest }
				ref={ ref }
				role="group"
				className={ clsx(
					styles.group,
					styles[ orientation ],
					className
				) }
			>
				{ children }
			</div>
		);
	}
);
