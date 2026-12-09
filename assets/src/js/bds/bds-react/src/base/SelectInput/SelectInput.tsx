import { createListCollection } from '@ark-ui/react/collection';
import { Portal } from '@ark-ui/react/portal';
import {
	useSelect,
	type UseSelectProps,
	type UseSelectReturn,
} from '@ark-ui/react/select';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import {
	useId,
	useMemo,
	useState,
	type KeyboardEvent,
	type ReactNode,
} from 'react';

import { DropdownItem } from '../DropdownItem';
import {
	INPUT_MODALITY_ATTR,
	useInputModality,
} from '../menu/useInputModality';
import { filterByLabel, scrollRowIntoList } from '../menu/collection';
import { MenuSearch } from '../menu/MenuSearch';
import { HintText } from '../HintText';
import { Label } from '../Label';
import { usePortaledBdsTheme } from '../theme/usePortaledBdsTheme';

import styles from './SelectInput.module.css';

export const SELECT_INPUT_SIZES = [ 'sm', 'md', 'lg' ] as const;

export type SelectInputSize = ( typeof SELECT_INPUT_SIZES )[ number ];

export interface SelectInputItem {
	value: string;
	label: string;
	icon?: ReactNode;
	disabled?: boolean;
}

export interface SelectInputProps {
	items: SelectInputItem[];
	label?: ReactNode;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	subLabel?: ReactNode;
	labelIcon?: ReactNode;
	hint?: ReactNode;
	placeholder?: string;
	size?: SelectInputSize;
	invalid?: boolean;
	disabled?: boolean;
	required?: boolean;
	iconLeading?: ReactNode;
	value?: string | null;
	defaultValue?: string;
	onValueChange?: ( value: string | null ) => void;
	open?: boolean;
	onOpenChange?: ( open: boolean ) => void;
	searchable?: boolean;
	searchPlaceholder?: string;
	searchLabel?: string;
	searchClearable?: boolean;
	searchClearLabel?: string;
	emptyMessage?: ReactNode | ( ( query: string ) => ReactNode );
	name?: string;
	id?: string;
	className?: string;
}

type SelectMachineOptions = {
	triggerId: string | undefined;
	rootId: string;
	items: SelectInputItem[];
	searchable: boolean;
	disabled: boolean;
	invalid: boolean;
	required: boolean;
	name?: string | undefined;
	open?: boolean | undefined;
	value?: string | null | undefined;
	defaultValue?: string | undefined;
	onValueChange?: ( ( value: string | null ) => void ) | undefined;
	onOpenChange?: ( ( open: boolean ) => void ) | undefined;
};

function useSelectInputApi( {
	rootId,
	triggerId,
	items,
	searchable,
	disabled,
	invalid,
	required,
	name,
	open,
	value,
	defaultValue,
	onValueChange,
	onOpenChange,
}: SelectMachineOptions ): UseSelectReturn< SelectInputItem > {
	const collection = useMemo(
		() =>
			createListCollection( {
				items,
				itemToValue: ( item ) => item.value,
				itemToString: ( item ) => item.label,
				isItemDisabled: ( item ) => item.disabled === true,
			} ),
		[ items ]
	);

	const props: UseSelectProps< SelectInputItem > = {
		id: rootId,
		collection,
		composite: ! searchable,
		scrollToIndexFn: scrollRowIntoList,
		disabled,
		invalid,
		required,
	};
	if ( triggerId !== undefined ) {
		props.ids = { trigger: triggerId };
	}
	if ( name !== undefined ) {
		props.name = name;
	}
	if ( open !== undefined ) {
		props.open = open;
	}
	if ( value !== undefined ) {
		props.value = value === null ? [] : [ value ];
	}
	if ( defaultValue !== undefined ) {
		props.defaultValue = [ defaultValue ];
	}
	if ( onValueChange ) {
		props.onValueChange = ( details ) =>
			onValueChange( details.value[ 0 ] ?? null );
	}
	if ( onOpenChange ) {
		props.onOpenChange = ( details ) => onOpenChange( details.open );
	}

	return useSelect( props );
}

type AccessibleNameProps =
	| Record< string, never >
	| { 'aria-label': string; 'aria-labelledby': undefined }
	| { 'aria-labelledby': string };

function accessibleNameProps(
	label: ReactNode,
	ariaLabel: string | undefined,
	labelledBy: string | undefined
): AccessibleNameProps {
	if ( label ) {
		return {};
	}
	if ( labelledBy ) {
		return { 'aria-labelledby': labelledBy };
	}
	if ( ariaLabel ) {
		return { 'aria-label': ariaLabel, 'aria-labelledby': undefined };
	}
	return {};
}

type SelectInputSearch = {
	query: string;
	listName: AccessibleNameProps;
	onQueryChange: ( query: string ) => void;
	placeholder: string;
	label: string;
	clearable: boolean;
	clearLabel: string;
	emptyMessage: ReactNode | ( ( query: string ) => ReactNode );
	listId: string;
};

const SEARCH_OWN_KEYS = new Set( [ ' ', 'Home', 'End' ] );

function keepSearchKey(
	event: KeyboardEvent< HTMLInputElement >,
	hasHighlight: boolean
) {
	if ( event.nativeEvent.isComposing || SEARCH_OWN_KEYS.has( event.key ) ) {
		event.stopPropagation();
		return;
	}
	if ( event.key === 'Enter' && ! hasHighlight ) {
		event.preventDefault();
		event.stopPropagation();
	}
}

function SelectInputSearchRow( {
	api,
	search,
}: {
	api: UseSelectReturn< SelectInputItem >;
	search: SelectInputSearch;
} ) {
	const activeDescendant = api.getListProps()[ 'aria-activedescendant' ];

	return (
		<MenuSearch
			value={ search.query }
			onValueChange={ search.onQueryChange }
			placeholder={ search.placeholder }
			label={ search.label }
			clearable={ search.clearable }
			clearLabel={ search.clearLabel }
			initialFocus
			inputProps={ {
				role: 'combobox',
				'aria-expanded': true,
				'aria-controls': search.listId,
				'aria-autocomplete': 'list',
				'aria-activedescendant': activeDescendant,
				autoComplete: 'off',
				onKeyDown: ( event: KeyboardEvent< HTMLInputElement > ) =>
					keepSearchKey( event, api.highlightedValue !== null ),
			} }
		/>
	);
}

function defaultEmptyMessage( query: string ): string {
	return `No results for ‘${ query }’`;
}

function SelectInputPortal( {
	api,
	items,
	theme,
	nameProps,
	search,
}: {
	api: UseSelectReturn< SelectInputItem >;
	items: SelectInputItem[];
	theme: string | undefined;
	nameProps: AccessibleNameProps;
	search: SelectInputSearch | null;
} ) {
	const modality = useInputModality();
	const isEmpty = search !== null && items.length === 0;
	const query = search ? search.query.trim() : '';
	let emptyText: ReactNode = null;
	if ( search && isEmpty && query ) {
		emptyText =
			typeof search.emptyMessage === 'function'
				? search.emptyMessage( query )
				: search.emptyMessage;
	}

	return (
		<Portal>
			<div data-bds-theme={ theme }>
				<div
					{ ...api.getPositionerProps() }
					className={ styles.positioner }
				>
					<div
						{ ...api.getContentProps() }
						{ ...nameProps }
						{ ...{ [ INPUT_MODALITY_ATTR ]: modality } }
						className={ styles.popover }
					>
						{ search ? (
							<SelectInputSearchRow
								api={ api }
								search={ search }
							/>
						) : null }
						<div
							{ ...api.getListProps() }
							{ ...( search
								? { id: search.listId, ...search.listName }
								: {} ) }
							hidden={ isEmpty }
							className={ styles.list }
						>
							{ items.map( ( item ) => {
								const state = api.getItemState( { item } );
								return (
									<DropdownItem
										key={ item.value }
										{ ...api.getItemProps( { item } ) }
										icon={ item.icon }
										highlighted={ state.selected }
										disabled={ state.disabled }
									>
										{ item.label }
									</DropdownItem>
								);
							} ) }
						</div>
						{ search ? (
							<output
								className={
									emptyText ? styles.empty : styles.status
								}
							>
								{ emptyText }
							</output>
						) : null }
					</div>
				</div>
			</div>
		</Portal>
	);
}

export function SelectInput( {
	items,
	label,
	'aria-label': ariaLabel,
	'aria-labelledby': labelledBy,
	subLabel,
	labelIcon,
	hint,
	placeholder = 'Select an option',
	size = 'md',
	invalid = false,
	disabled = false,
	required = false,
	iconLeading,
	value,
	defaultValue,
	onValueChange,
	open,
	onOpenChange,
	searchable = false,
	searchPlaceholder = 'Search...',
	searchLabel = 'Search',
	searchClearable = false,
	searchClearLabel = 'Clear search',
	emptyMessage = defaultEmptyMessage,
	name,
	id,
	className,
}: SelectInputProps ) {
	const generatedId = useId();
	const rootId = id ?? generatedId;
	const hintId = `${ rootId }-hint`;

	const [ query, setQuery ] = useState( '' );
	const visible = useMemo(
		() => ( searchable ? filterByLabel( items, query ) : items ),
		[ items, query, searchable ]
	);

	const api = useSelectInputApi( {
		rootId,
		triggerId: id,
		items: visible,
		searchable,
		disabled,
		invalid,
		required,
		name,
		open,
		value,
		defaultValue,
		onValueChange,
		onOpenChange,
	} );

	const [ queryOpen, setQueryOpen ] = useState( api.open );
	if ( api.open !== queryOpen ) {
		setQueryOpen( api.open );
		setQuery( '' );
	}

	const onQueryChange = ( next: string ) => {
		setQuery( next );
		const first = filterByLabel( items, next ).find(
			( item ) => item.disabled !== true
		);
		if ( first ) {
			api.setHighlightValue( first.value );
		} else {
			api.clearHighlightValue();
		}
	};

	const nameProps = accessibleNameProps( label, ariaLabel, labelledBy );

	const search: SelectInputSearch | null = searchable
		? {
				query,
				listName: label
					? { 'aria-labelledby': api.getLabelProps().id ?? '' }
					: nameProps,
				onQueryChange,
				placeholder: searchPlaceholder,
				label: searchLabel,
				clearable: searchClearable,
				clearLabel: searchClearLabel,
				emptyMessage,
				listId: `${ rootId }-search-list`,
			}
		: null;

	const selectedValue = api.value[ 0 ];
	const selected =
		selectedValue === undefined
			? undefined
			: items.find( ( item ) => item.value === selectedValue );
	const { hostRef, theme } = usePortaledBdsTheme< HTMLDivElement >(
		api.open
	);

	return (
		<div
			ref={ hostRef }
			{ ...api.getRootProps() }
			className={ clsx(
				styles.field,
				styles[ size ],
				invalid && styles.invalid,
				className
			) }
		>
			{ label ? (
				<Label
					{ ...api.getLabelProps() }
					required={ required }
					subLabel={ subLabel }
					icon={ labelIcon }
				>
					{ label }
				</Label>
			) : null }

			<button
				{ ...api.getTriggerProps() }
				type="button"
				className={ styles.container }
				{ ...nameProps }
				{ ...( searchable
					? { 'aria-haspopup': 'dialog' as const }
					: {} ) }
				{ ...( hint ? { 'aria-describedby': hintId } : {} ) }
			>
				<span className={ styles.inputContainer }>
					{ iconLeading ? (
						<span className={ styles.icon } aria-hidden="true">
							{ iconLeading }
						</span>
					) : null }
					<span
						{ ...api.getValueTextProps() }
						className={ clsx(
							styles.value,
							! selected && styles.placeholder
						) }
					>
						{ selected ? selected.label : placeholder }
					</span>
					<span
						{ ...api.getIndicatorProps() }
						className={ styles.indicator }
						aria-hidden="true"
					>
						<ChevronDown />
					</span>
				</span>
			</button>

			{ api.open ? (
				<SelectInputPortal
					api={ api }
					items={ visible }
					theme={ theme }
					nameProps={ nameProps }
					search={ search }
				/>
			) : null }

			{ name ? (
				<select { ...api.getHiddenSelectProps() }>
					<option value="" />
					{ items.map( ( item ) => (
						<option key={ item.value } value={ item.value }>
							{ item.label }
						</option>
					) ) }
				</select>
			) : null }

			{ hint ? (
				<HintText id={ hintId } size="sm">
					{ hint }
				</HintText>
			) : null }
		</div>
	);
}
