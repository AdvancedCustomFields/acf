export const PAGE_SHELL_WIDTH_MIN_PX = 920;

export const PAGE_SHELL_WIDTH_MAX_PX = 1280;

export const PAGE_SHELL_CONTAINER_NAME = 'bds-page';

export const SECTION_ROW_LABEL_WIDTH_PX = 320;

export const SECTION_ROW_CONTAINER_NAME = 'bds-section-row';

export const SECTION_ROW_STACK_BELOW_PX = 600;

export const PAGE_SHELL_PADDING = [ 'default', 'none' ] as const;
export type PageShellPadding = ( typeof PAGE_SHELL_PADDING )[ number ];

export const PAGE_SHELL_GAP = [ 'default', 'none' ] as const;
export type PageShellGap = ( typeof PAGE_SHELL_GAP )[ number ];
