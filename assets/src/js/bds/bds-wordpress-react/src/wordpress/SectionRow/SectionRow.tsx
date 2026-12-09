import clsx from 'clsx';
import type { FC, HTMLAttributes, ReactNode } from 'react';

import { Label } from '@wpengine/bds-react/base/Label';

import styles from './SectionRow.module.css';

export interface SectionRowLabelProps extends HTMLAttributes< HTMLDivElement > {
	label: ReactNode;
	supportingText?: ReactNode | undefined;
	required?: boolean | undefined;
	requiredLabel?: string | undefined;
	htmlFor?: string | undefined;
	labelId?: string | undefined;
	supportingTextId?: string | undefined;
}

export interface SectionRowContentAreaProps extends HTMLAttributes< HTMLDivElement > {
	children?: ReactNode;
}

export interface SectionRowProps extends HTMLAttributes< HTMLDivElement > {
	children?: ReactNode;
	label?: ReactNode;
	supportingText?: SectionRowLabelProps[ 'supportingText' ];
	required?: SectionRowLabelProps[ 'required' ];
	requiredLabel?: string | undefined;
	htmlFor?: SectionRowLabelProps[ 'htmlFor' ];
	labelId?: SectionRowLabelProps[ 'labelId' ];
	supportingTextId?: SectionRowLabelProps[ 'supportingTextId' ];
}

type WithRetiredProp< P > = Omit< P, 'requiredLabel' > & {
	requiredLabel?: unknown;
};

export function SectionRowLabel( props: SectionRowLabelProps ) {
	const {
		label,
		supportingText,
		required = false,
		htmlFor,
		labelId,
		supportingTextId,
		className,
		children,
		requiredLabel: _retired,
		...rest
	}: WithRetiredProp< SectionRowLabelProps > = props;

	return (
		<div { ...rest } className={ clsx( styles.label, className ) }>
			<Label
				{ ...( labelId ? { id: labelId } : {} ) }
				{ ...( htmlFor ? { htmlFor } : {} ) }
				required={ required }
			>
				{ label }
			</Label>
			{ supportingText ? (
				<p id={ supportingTextId } className={ styles.supportingText }>
					{ supportingText }
				</p>
			) : null }
			{ children }
		</div>
	);
}

export function SectionRowContentArea( {
	children,
	className,
	...rest
}: SectionRowContentAreaProps ) {
	return (
		<div { ...rest } className={ clsx( styles.contentArea, className ) }>
			{ children }
		</div>
	);
}

export interface SectionRowComponent extends FC< SectionRowProps > {
	Label: typeof SectionRowLabel;
	ContentArea: typeof SectionRowContentArea;
}

export const SectionRow = ( ( props: SectionRowProps ) => {
	const {
		children,
		label,
		supportingText,
		required,
		htmlFor,
		labelId,
		supportingTextId,
		className,
		requiredLabel: _retired,
		...rest
	}: WithRetiredProp< SectionRowProps > = props;

	return (
		<div { ...rest } className={ clsx( styles.row, className ) }>
			{ label === undefined ? (
				children
			) : (
				<>
					<SectionRowLabel
						label={ label }
						supportingText={ supportingText }
						required={ required }
						htmlFor={ htmlFor }
						labelId={ labelId }
						supportingTextId={ supportingTextId }
					/>
					<SectionRowContentArea>{ children }</SectionRowContentArea>
				</>
			) }
		</div>
	);
} ) as SectionRowComponent;

SectionRow.Label = SectionRowLabel;
SectionRow.ContentArea = SectionRowContentArea;
