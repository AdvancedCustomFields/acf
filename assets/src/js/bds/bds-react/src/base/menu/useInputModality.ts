import { useSyncExternalStore } from 'react';

export type InputModality = 'keyboard' | 'pointer';

export const INPUT_MODALITY_ATTR = 'data-bds-nav';

let modality: InputModality = 'pointer';
const subscribers = new Set< () => void >();

function setModality( next: InputModality ) {
	if ( next === modality ) {
		return;
	}
	modality = next;
	for ( const notify of subscribers ) {
		notify();
	}
}

const NAVIGATION_KEYS = new Set( [
	'Tab',
	'ArrowUp',
	'ArrowDown',
	'PageUp',
	'PageDown',
] );

function isTextEntry( target: EventTarget | null ): boolean {
	if ( ! ( target instanceof HTMLElement ) ) {
		return false;
	}
	if ( target.isContentEditable || target instanceof HTMLTextAreaElement ) {
		return true;
	}
	if ( ! ( target instanceof HTMLInputElement ) ) {
		return false;
	}
	return ! [ 'checkbox', 'radio', 'button', 'submit', 'reset' ].includes(
		target.type
	);
}

function handleKeyDown( event: KeyboardEvent ) {
	if ( event.metaKey || event.altKey || event.ctrlKey ) {
		return;
	}
	if ( isTextEntry( event.target ) && ! NAVIGATION_KEYS.has( event.key ) ) {
		return;
	}
	setModality( 'keyboard' );
}

function handlePointer() {
	setModality( 'pointer' );
}

export function useInputModality(): InputModality {
	return useSyncExternalStore( subscribe, getSnapshot, getServerSnapshot );
}

function subscribe( notify: () => void ) {
	if ( subscribers.size === 0 ) {
		document.addEventListener( 'keydown', handleKeyDown, true );
		document.addEventListener( 'pointerdown', handlePointer, true );
		document.addEventListener( 'pointermove', handlePointer, true );
	}
	subscribers.add( notify );

	return () => {
		subscribers.delete( notify );
		if ( subscribers.size === 0 ) {
			document.removeEventListener( 'keydown', handleKeyDown, true );
			document.removeEventListener( 'pointerdown', handlePointer, true );
			document.removeEventListener( 'pointermove', handlePointer, true );
		}
	};
}

function getSnapshot(): InputModality {
	return modality;
}

function getServerSnapshot(): InputModality {
	return 'pointer';
}

export function currentInputModality(): InputModality {
	return modality;
}
