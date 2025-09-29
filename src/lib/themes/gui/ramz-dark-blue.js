const guiColors = {
    'color-scheme': 'dark',

    // Primary backgrounds using the dark blue palette
    'ui-primary': '#0D1B2A',        // Deep Navy - Background Primary
    'ui-secondary': '#1B263B',      // Dark Blue Slate - Background Secondary
    'ui-tertiary': '#415A77',       // Steel Blue - Accent/Primary Highlight

    // Modal colors
    'ui-modal-overlay': '#0D1B2Aaa',
    'ui-modal-background': '#0D1B2A',
    'ui-modal-foreground': '#E0E1DD',  // Off-White - Text Primary
    'ui-modal-header-background': '#1B263B',
    'ui-modal-header-foreground': '#E0E1DD',

    'ui-white': '#0D1B2A',

    'ui-black-transparent': '#E0E1DD26',

    'text-primary': '#E0E1DD',      // Off-White - Text Primary

    'menu-bar-background': '#1B263B',  // Dark Blue Slate
    'menu-bar-foreground': '#E0E1DD',

    'assets-background': '#0D1B2A',

    'input-background': '#1B263B',

    'popover-background': '#1B263B',

    'badge-background': '#415A77',
    'badge-border': '#778DA9',      // Cool Gray-Blue - Accent Secondary

    'fullscreen-background': '#0D1B2A',
    'fullscreen-accent': '#0D1B2A',

    'page-background': '#0D1B2A',
    'page-foreground': '#E0E1DD',

    'project-title-inactive': '#A9B4C2',  // Muted Light Blue-Gray - Text Secondary
    'project-title-hover': '#4EA8DE3f',   // Bright Sky Blue with transparency

    'link-color': '#4EA8DE',        // Bright Sky Blue - Interactive/Accent Bright

    // Icon filters for dark theme
    'filter-icon-black': 'invert(100%)',
    'filter-icon-gray': 'grayscale(100%) brightness(1.7)',
    'filter-icon-white': 'brightness(0) invert(100%)',

    'paint-filter-icon-gray': 'brightness(1.7)'
};

const blockColors = {
    insertionMarker: '#4EA8DE',     // Bright Sky Blue
    workspace: '#1B263B',          // Dark Blue Slate
    toolboxSelected: '#415A77',    // Steel Blue
    toolboxText: '#E0E1DD',        // Off-White
    toolbox: '#0D1B2A',           // Deep Navy
    flyout: '#0D1B2A',
    scrollbar: '#778DA9',          // Cool Gray-Blue
    valueReportBackground: '#1B263B',
    valueReportBorder: '#415A77',
    valueReportForeground: '#E0E1DD',
    contextMenuBackground: '#0D1B2A',
    contextMenuBorder: '#415A7726',
    contextMenuForeground: '#E0E1DD',
    contextMenuActiveBackground: '#415A77',
    contextMenuDisabledForeground: '#778DA9',
    flyoutLabelColor: '#E0E1DD',
    checkboxInactiveBackground: '#1B263B',
    checkboxInactiveBorder: '#778DA9',
    buttonBorder: '#778DA9',
    buttonActiveBackground: '#415A77',
    buttonForeground: '#E0E1DD',
    zoomIconFilter: 'invert(100%)',
    gridColor: '#415A77'
};

export {
    guiColors,
    blockColors
};