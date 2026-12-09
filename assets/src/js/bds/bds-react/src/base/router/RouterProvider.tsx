import {
	createContext,
	useContext,
	useMemo,
	type MouseEvent,
	type ReactNode,
} from 'react';

export interface RouterProviderProps {
	navigate: ( href: string ) => void;
	resolveHref?: ( href: string ) => string;
	children?: ReactNode;
}

interface RouterContextValue {
	navigate: ( href: string ) => void;
	resolveHref: ( href: string ) => string;
}

const RouterContext = createContext< RouterContextValue | null >( null );

function identity( href: string ): string {
	return href;
}

export function RouterProvider( {
	navigate,
	resolveHref = identity,
	children,
}: RouterProviderProps ) {
	const value = useMemo(
		() => ( { navigate, resolveHref } ),
		[ navigate, resolveHref ]
	);
	return (
		<RouterContext.Provider value={ value }>
			{ children }
		</RouterContext.Provider>
	);
}

export function isRouterNavigableClick(
	event: MouseEvent< HTMLAnchorElement >
): boolean {
	if (
		event.defaultPrevented ||
		event.button !== 0 ||
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey
	) {
		return false;
	}
	const anchor = event.currentTarget;
	const target = anchor.getAttribute( 'target' );
	if (
		( target != null && target !== '' && target !== '_self' ) ||
		anchor.hasAttribute( 'download' )
	) {
		return false;
	}
	if ( ! anchor.hasAttribute( 'href' ) ) {
		return false;
	}
	try {
		return new URL( anchor.href ).origin === globalThis.location.origin;
	} catch {
		return false;
	}
}

export function isAppPath( href: string ): boolean {
	return href.startsWith( '/' ) && ! href.startsWith( '//' );
}

export function linkRel(
	target: string | undefined,
	rel: string | undefined
): string | undefined {
	if ( rel != null ) {
		return rel;
	}
	return target === '_blank' ? 'noopener noreferrer' : undefined;
}

export function useRouterLink(
	href: string | undefined,
	onClick: ( ( event: MouseEvent< HTMLAnchorElement > ) => void ) | undefined
): {
	href: string | undefined;
	onClick: ( event: MouseEvent< HTMLAnchorElement > ) => void;
} {
	const router = useContext( RouterContext );
	const routed =
		router != null && href !== undefined && isAppPath( href )
			? { router, href }
			: null;
	return {
		href: routed ? routed.router.resolveHref( routed.href ) : href,
		onClick: ( event ) => {
			onClick?.( event );
			if ( routed == null || ! isRouterNavigableClick( event ) ) {
				return;
			}
			event.preventDefault();
			routed.router.navigate( routed.href );
		},
	};
}
