import { useLayoutEffect, useRef, useState } from 'react';

export type BdsTheme = 'light' | 'dark';

export function usePortaledBdsTheme< T extends HTMLElement = HTMLElement >(
	open: boolean,
	override?: BdsTheme
) {
	const hostRef = useRef< T >( null );
	const [ theme, setTheme ] = useState< string | undefined >( undefined );

	useLayoutEffect( () => {
		const read = () => {
			const host = hostRef.current?.closest( '[data-bds-theme]' );
			const next =
				host instanceof HTMLElement
					? host.dataset[ 'bdsTheme' ] || undefined
					: undefined;
			setTheme( ( current ) => ( current === next ? current : next ) );
		};

		read();
		if ( ! open ) {
			return;
		}

		const host = hostRef.current?.closest( '[data-bds-theme]' );
		if ( ! ( host instanceof HTMLElement ) ) {
			return;
		}

		const observer = new MutationObserver( read );
		observer.observe( host, {
			attributes: true,
			attributeFilter: [ 'data-bds-theme' ],
		} );
		return () => observer.disconnect();
	}, [ open ] );

	return { hostRef, theme: override ?? theme } as const;
}
