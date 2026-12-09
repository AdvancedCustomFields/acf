import clsx from 'clsx';
import { Check } from 'lucide-react';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import { Checkbox } from '../Checkbox';
import { Separator } from '../Separator';
import { Switch } from '../Switch';

import styles from './DropdownItem.module.css';

export const DROPDOWN_ITEM_TYPES = [
	'basic',
	'checkbox',
	'switch',
	'user',
	'divider',
	'group-title',
] as const;

export type DropdownItemType = ( typeof DROPDOWN_ITEM_TYPES )[ number ];

export interface DropdownItemProps extends Omit<
	HTMLAttributes< HTMLDivElement >,
	'children'
> {
	type?: DropdownItemType;
	children?: ReactNode;
	icon?: ReactNode;
	highlighted?: boolean;
	check?: boolean;
	checked?: boolean;
	disabled?: boolean;
	avatar?: ReactNode;
	description?: ReactNode;
}

function CheckMark( { shown }: { shown: boolean } ) {
	if ( ! shown ) {
		return null;
	}
	return (
		<span className={ styles.check } aria-hidden="true">
			<Check />
		</span>
	);
}

function RowControl( {
	type,
	checked,
}: {
	type: DropdownItemType;
	checked: boolean;
} ) {
	if ( type === 'checkbox' ) {
		return (
			<span className={ styles.control } aria-hidden="true">
				<Checkbox checked={ checked } readOnly tabIndex={ -1 } />
			</span>
		);
	}
	if ( type === 'switch' ) {
		return (
			<span className={ styles.control } aria-hidden="true">
				<Switch checked={ checked } readOnly tabIndex={ -1 } />
			</span>
		);
	}
	return null;
}

export const DropdownItem = forwardRef< HTMLDivElement, DropdownItemProps >(
	function DropdownItem(
		{
			type = 'basic',
			children,
			icon,
			highlighted = false,
			check = false,
			checked = false,
			disabled = false,
			avatar,
			description,
			className,
			...rest
		},
		ref
	) {
		if ( type === 'divider' ) {
			return (
				<div
					{ ...rest }
					ref={ ref }
					className={ clsx( styles.divider, className ) }
				>
					<Separator appearance="subtle" />
				</div>
			);
		}

		if ( type === 'group-title' ) {
			return (
				<div
					{ ...rest }
					ref={ ref }
					className={ clsx( styles.groupTitle, className ) }
				>
					{ children }
				</div>
			);
		}

		const disabledAttrs = disabled ? { 'data-disabled': '' } : {};

		const rowClassName = clsx(
			styles.item,
			type === 'user' && styles.user,
			highlighted && styles.selected,
			className
		);

		if ( type === 'user' ) {
			return (
				<div
					{ ...rest }
					ref={ ref }
					className={ rowClassName }
					{ ...disabledAttrs }
				>
					{ avatar }
					<span className={ styles.userDetails }>
						<span className={ styles.userName }>{ children }</span>
						{ description ? (
							<span className={ styles.userDescription }>
								{ description }
							</span>
						) : null }
					</span>
					<CheckMark shown={ highlighted || check } />
				</div>
			);
		}

		return (
			<div
				{ ...rest }
				ref={ ref }
				className={ rowClassName }
				{ ...disabledAttrs }
			>
				<span className={ styles.wrapper }>
					{ icon ? (
						<span className={ styles.icon } aria-hidden="true">
							{ icon }
						</span>
					) : null }
					<span className={ styles.label }>{ children }</span>
				</span>

				<RowControl type={ type } checked={ checked } />

				<CheckMark shown={ highlighted || check } />
			</div>
		);
	}
);
