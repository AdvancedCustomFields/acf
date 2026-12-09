import { useTabs } from '@ark-ui/react/tabs';
import type { UseTabsReturn } from '@ark-ui/react/tabs';
import clsx from 'clsx';
import { createContext, forwardRef, useContext, useMemo } from 'react';
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

import { Badge } from '../Badge';
import styles from './Tabs.module.css';

export const HORIZONTAL_TAB_STYLES = [ 'line', 'button', 'accent' ] as const;

export const VERTICAL_TAB_STYLES = [ 'button', 'accent' ] as const;

export type HorizontalTabStyle = ( typeof HORIZONTAL_TAB_STYLES )[ number ];

export type VerticalTabStyle = ( typeof VERTICAL_TAB_STYLES )[ number ];

type TabAppearance = HorizontalTabStyle | VerticalTabStyle;

interface TabsContextValue {
	api: UseTabsReturn;
	appearance: TabAppearance;
	orientation: 'horizontal' | 'vertical';
}

function listAttributes(
	orientation: 'horizontal' | 'vertical',
	appearance: TabAppearance
) {
	return {
		'data-part': 'list',
		'data-orientation': orientation,
		'data-appearance': appearance,
	};
}

const TabsContext = createContext< TabsContextValue | null >( null );

const TabNavContext = createContext< TabAppearance | null >( null );

function useTabsContext( component: string ): TabsContextValue {
	const context = useContext( TabsContext );
	if ( ! context ) {
		throw new Error( `<${ component }> must be rendered inside <Tabs>.` );
	}
	return context;
}

function useTabsApi( component: string ): UseTabsReturn {
	return useTabsContext( component ).api;
}

interface TabsBaseProps extends Omit<
	HTMLAttributes< HTMLDivElement >,
	'onChange' | 'defaultValue'
> {
	children: ReactNode;
	value?: string;
	defaultValue?: string;
	onValueChange?: ( value: string ) => void;
	activationMode?: 'automatic' | 'manual';
}

export interface HorizontalTabsProps extends TabsBaseProps {
	orientation?: 'horizontal';
	appearance?: HorizontalTabStyle;
}

export interface VerticalTabsProps extends TabsBaseProps {
	orientation: 'vertical';
	appearance?: VerticalTabStyle;
}

export type TabsProps = HorizontalTabsProps | VerticalTabsProps;

export function Tabs( {
	children,
	value,
	defaultValue,
	onValueChange,
	activationMode,
	orientation = 'horizontal',
	appearance = orientation === 'vertical' ? 'button' : 'line',
	className,
	...rest
}: TabsProps ) {
	const api = useTabs( {
		value,
		defaultValue,
		orientation,
		activationMode,
		onValueChange: onValueChange
			? ( details ) => onValueChange( details.value )
			: undefined,
	} );
	const context = useMemo(
		() => ( { api, appearance, orientation } ),
		[ api, appearance, orientation ]
	);

	return (
		<TabsContext.Provider value={ context }>
			<div
				{ ...rest }
				{ ...api.getRootProps() }
				className={ clsx(
					styles.root,
					styles[ orientation ],
					className
				) }
			>
				{ children }
			</div>
		</TabsContext.Provider>
	);
}

export interface TabListProps extends HTMLAttributes< HTMLDivElement > {
	children: ReactNode;
	'aria-label'?: string;
}

export function TabList( {
	children,
	className,
	'aria-label': ariaLabel,
	...rest
}: TabListProps ) {
	const { api, appearance, orientation } = useTabsContext( 'TabList' );

	return (
		<div
			{ ...rest }
			{ ...api.getListProps() }
			{ ...( ariaLabel === undefined
				? {}
				: { 'aria-label': ariaLabel } ) }
			{ ...listAttributes( orientation, appearance ) }
			className={ clsx( styles.list, className ) }
		>
			{ children }
		</div>
	);
}

export interface TabProps extends Omit<
	HTMLAttributes< HTMLButtonElement >,
	'children'
> {
	value: string;
	children: ReactNode;
	icon?: ReactNode;
	badge?: ReactNode;
	disabled?: boolean;
}

interface TabContentProps {
	appearance: TabAppearance;
	icon: ReactNode;
	badge: ReactNode;
	children: ReactNode;
}

function TabContent( { appearance, icon, badge, children }: TabContentProps ) {
	return (
		<>
			<span className={ styles.content }>
				{ icon ? (
					<span aria-hidden="true" className={ styles.icon }>
						{ icon }
					</span>
				) : null }
				<span className={ styles.label }>{ children }</span>
			</span>
			{ badge === undefined || badge === null ? null : (
				<>
					{ ' ' }
					<Badge
						size="sm"
						radius="pill"
						stroke
						color={ appearance === 'accent' ? 'gray' : 'blue' }
					>
						{ badge }
					</Badge>
				</>
			) }
		</>
	);
}

export function Tab( {
	value,
	children,
	icon,
	badge,
	disabled,
	className,
	...rest
}: TabProps ) {
	const { api, appearance } = useTabsContext( 'Tab' );
	const triggerProps = {
		value,
		...( disabled === undefined ? {} : { disabled } ),
	};

	return (
		<button
			type="button"
			{ ...rest }
			{ ...api.getTriggerProps( triggerProps ) }
			className={ clsx( styles.tab, className ) }
		>
			<TabContent appearance={ appearance } icon={ icon } badge={ badge }>
				{ children }
			</TabContent>
		</button>
	);
}

export interface TabPanelProps extends HTMLAttributes< HTMLDivElement > {
	value: string;
	children?: ReactNode;
}

export function TabPanel( {
	value,
	children,
	className,
	...rest
}: TabPanelProps ) {
	const api = useTabsApi( 'TabPanel' );

	return (
		<div
			{ ...rest }
			{ ...api.getContentProps( { value } ) }
			className={ clsx( styles.panel, className ) }
		>
			{ children }
		</div>
	);
}

interface TabNavBaseProps extends HTMLAttributes< HTMLElement > {
	children: ReactNode;
	'aria-label': string;
}

export interface HorizontalTabNavProps extends TabNavBaseProps {
	orientation?: 'horizontal';
	appearance?: HorizontalTabStyle;
}

export interface VerticalTabNavProps extends TabNavBaseProps {
	orientation: 'vertical';
	appearance?: VerticalTabStyle;
}

export type TabNavProps = HorizontalTabNavProps | VerticalTabNavProps;

export function TabNav( {
	children,
	orientation = 'horizontal',
	appearance = orientation === 'vertical' ? 'button' : 'line',
	className,
	...rest
}: TabNavProps ) {
	return (
		<TabNavContext.Provider value={ appearance }>
			<nav
				{ ...rest }
				className={ clsx(
					styles.root,
					styles[ orientation ],
					className
				) }
			>
				<ul
					{ ...listAttributes( orientation, appearance ) }
					className={ styles.list }
				>
					{ children }
				</ul>
			</nav>
		</TabNavContext.Provider>
	);
}

export interface TabLinkProps extends AnchorHTMLAttributes< HTMLAnchorElement > {
	href: string;
	children: ReactNode;
	current?: boolean;
	icon?: ReactNode;
	badge?: ReactNode;
}

export const TabLink = forwardRef< HTMLAnchorElement, TabLinkProps >(
	function TabLink(
		{ children, current = false, icon, badge, className, ...rest },
		ref
	) {
		const appearance = useContext( TabNavContext );
		if ( ! appearance ) {
			throw new Error( '<TabLink> must be rendered inside <TabNav>.' );
		}
		const currentProps = current
			? { 'aria-current': 'page' as const, 'data-selected': '' }
			: {};

		return (
			<li className={ styles.item }>
				<a
					{ ...rest }
					{ ...currentProps }
					ref={ ref }
					className={ clsx( styles.tab, className ) }
				>
					<TabContent
						appearance={ appearance }
						icon={ icon }
						badge={ badge }
					>
						{ children }
					</TabContent>
				</a>
			</li>
		);
	}
);
