// frontend/src/utils/styles.js
// Using Tailwind 4 tokens defined in frontend/src/index.css

/**
 * BRAND & NAVIGATION
 */

// Active state :: solid orange
export const NAV_ACTIVE = `
    bg-brand-orange text-white shadow-md shadow-orange-900/20
`;

// Core Style :: for any clickable items in sidebar or navbar
export const NAV_BASE = `
    group relative flex items-center rounded-lg transition-all duration-200 outline-none
    text-gray-700 dark:text-gray-300
`;

// Hover logic :: subtle orange
export const NAV_HOVER = `
    hover:bg-nav-hover dark:hover:bg-dark-nav-hover
    hover:text-nav-link dark:hover:text-dark-nav-link
`;

// NAV_ITEMS
export const NAV_ITEM_BASE = `
    group relative flex items-center transition-all duration-200 rounded-md
    /* Mobile */
    flex-1 justify-center h-12
    /* Desktop */
    md:flex-none md:h-12 md:transition-[width,margin] md:duration-300
`;

export const NAV_ITEM_ACTIVE = `
    bg-orange-600 text-white shadow-md shadow-orange-900/20
`;

export const NAV_ITEM_INACTIVE = `
    text-gray-700 dark:text-gray-300
    hover:bg-orange-100 dark:hover:bg-gray-800
    hover:text-brand-orange dark:hover:text-dark-nav-link
`;

/**
 * ACCOUNT ACTIONS (UserMenu)
 */

// Logout specific styling :: red theme
export const LOGOUT_STYLE = `
    flex w-full items-center gap-3 p-3 text-sm font-bold transition-all rounded-md
    text-logout-link/80 dark:text-dark-logout-link/80
    hover:bg-logout-hover dark:hover:bg-dark-logout-hover
    hover:text-logout-link dark:hover:text-dark-logout-link
    dark:hover:text-red-400
`;

/**
 * OVERLAYS & TOOLTIPS
 */

export const DROPDOWN_MENU = `
    absolute z-50 p-2 w-48 rounded-xl shadow-2xl border
    bg-white dark:bg-gray-900
    border-gray-200 dark:border-gray-800
    animate-in fade-in slide-in-from-bottom-2 duration-200
`;

export const SIDEBAR_ICON = `
    hidden md:flex
    relative items-center h-12 md:mx-2 px-3
    rounded-md transition-colors duration-200
    text-gray-700 dark:text-gray-300
    hover:text-brand-orange dark:hover:text-dark-nav-link
    hover:bg-orange-100 dark:hover:bg-gray-800
`;

export const TOOLTIP_ARROW = `
    absolute top-1/2 -left-1 -translate-y-1/2
    w-2 h-2 rotate-45
    bg-tooltip-bg dark:bg-dark-nav-hover
    border-l border-b border-transparent dark:border-gray-700
`;

export const TOOLTIP_BOX = `
    invisible flex opacity-0
    md:group-hover/item:visible
    md:group-hover/item:opacity-100
    md:group-data-[expanded=true]/sidebar:hidden
    transition-opacity duration-150
    absolute left-full ml-4 z-50   
    pointer-events-none
`;

export const TOOLTIP_STYLE = `
    px-3 py-2 rounded-md shadow-2xl border whitespace-nowrap
    bg-tooltip-bg dark:bg-dark-nav-hover
    text-white text-xs font-bold
    border-transparent dark:border-gray-700
`;
