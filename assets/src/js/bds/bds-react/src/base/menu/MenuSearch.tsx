import { Search, X } from 'lucide-react';
import { useRef, type InputHTMLAttributes, type KeyboardEvent } from 'react';

import styles from './menu.module.css';

export interface MenuSearchProps {
	value?: string | undefined;
	onValueChange?: ( ( value: string ) => void ) | undefined;
	placeholder: string;
	label: string;
	clearable: boolean;
	clearLabel: string;
	initialFocus?: boolean;
	inputProps?: Omit<
		InputHTMLAttributes< HTMLInputElement >,
		'type' | 'className' | 'value' | 'defaultValue' | 'onChange'
	>;
}

export function MenuSearch( {
	value,
	onValueChange,
	placeholder,
	label,
	clearable,
	clearLabel,
	initialFocus = false,
	inputProps,
}: MenuSearchProps ) {
	const inputRef = useRef< HTMLInputElement >( null );
	const valueProps = value === undefined ? {} : { value };
	const focusProps = initialFocus ? { 'data-autofocus': '' } : {};

	const keepClearKey = ( event: KeyboardEvent< HTMLButtonElement > ) => {
		if ( event.key === 'Enter' || event.key === ' ' ) {
			event.stopPropagation();
		}
	};

	return (
		<div className={ styles.search }>
			<div className={ styles.searchWrapper }>
				<span className={ styles.searchIcon } aria-hidden="true">
					<Search />
				</span>
				<input
					{ ...inputProps }
					ref={ inputRef }
					type="text"
					className={ styles.searchInput }
					placeholder={ placeholder }
					aria-label={ label }
					{ ...focusProps }
					{ ...valueProps }
					onChange={ ( event ) =>
						onValueChange?.( event.target.value )
					}
				/>
				{ clearable ? (
					<button
						type="button"
						className={ styles.searchClear }
						aria-label={ clearLabel }
						onKeyDown={ keepClearKey }
						onClick={ () => {
							onValueChange?.( '' );
							inputRef.current?.focus();
						} }
					>
						<X aria-hidden="true" />
					</button>
				) : null }
			</div>
		</div>
	);
}
