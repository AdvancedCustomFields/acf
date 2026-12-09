export function filterByLabel< T extends { label: string } >(
	items: T[],
	query: string
): T[] {
	const needle = query.trim().toLowerCase();
	if ( ! needle ) {
		return items;
	}
	return items.filter( ( item ) =>
		item.label.toLowerCase().includes( needle )
	);
}

export function scrollRowIntoList( {
	getElement,
}: {
	getElement: () => HTMLElement | null;
} ): void {
	const row = getElement();
	if ( typeof row?.scrollIntoView === 'function' ) {
		row.scrollIntoView( { block: 'nearest' } );
	}
}
