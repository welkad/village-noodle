// frontend/src/components/NavHelpers.jsx
import { Link, useLocation } from 'react-router-dom';
import { TOOLTIP_ARROW, TOOLTIP_BOX, TOOLTIP_STYLE } from '../utils/styles';

/* NavItem component */
export function NavItem ({ icon, label, href }) {
    const location = useLocation();

    // Exact match for home, startsWith for others
    const active = href === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(href);

    return (
        <NavButton 
            icon={icon}
            label={label}
            href={href}
            isActive={active}
        />
    );
}

/* NavButton */
export function NavButton({ 
    icon: Icon,
    label,
    children,
    onClick,
    href,
    isMobile = false,
    className = "",
    isActive = false
}) {
    const Component = href ? Link : 'button';

    return (
        <Component
            to={href}
            onClick={onClick}
            className={`
                group/item flex h-12 w-full rounded-md transition-colors
                items-center
                ${isMobile ? "justify-center" : "justify-start px-3"}
                ${isActive
                    ? "bg-orange-100 text-brand-orange dark:bg-gray-800"
                    : "text-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 hover:bg-orange-100 hover:text-brand-orange"
                }                              
                ${className}
            `}
        >
            {/* Icon */}
            <div className="flex items-center justify-center shrink-0 w-6 h-6">
                <Icon className="w-6 h-6" />
            </div>

            {/* Label: Only visible on Desktop when Sidebar is expanded */}
            {!isMobile && (
                <span className="
                    ml-2 font-medium whitespace-nowrap overflow-hidden
                    transition-all duration-200 ease-out delay-75
                    opacity-0 max-w-0 
                    group-data-[expanded=true]/sidebar:opacity-100
                    group-data-[expanded=true]/sidebar:max-w-40                          
                ">
                    {label}
                </span>
            )}

            {/* Tooltip (only when sidebar collapsed) */}
            <div className={TOOLTIP_BOX}>
                <div className={TOOLTIP_STYLE}>
                    {label}
                    <div className={TOOLTIP_ARROW} />
                </div>
            </div>

            {children}
        </Component>
    );
}

/* Shared Icon Wrapper */
const IconBase = ({ className = "", children, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={`w-6 h-6 ${className}`}
        {...props}
    >   
        {children}
    </svg>
);

/* Icons */
export const HomeIcon = ({ className = "", ...props }) => (
    <IconBase className={className} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </IconBase>
);
export const SearchIcon = ({ className = "", ...props }) => (
    <IconBase className={className} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </IconBase>
);
export const RandomIcon = ({ className = "", ...props }) => (
    <IconBase className={className} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round"
            d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"/>
    </IconBase>
);
export const AddIcon = ({ className = "", ...props }) => (
    <IconBase className={className} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round"
            d="M12 4v16m8-8H4" />
    </IconBase>
);
export const UserIcon = ({ className = "", ...props }) => (
    <IconBase className={className} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </IconBase>
);

export const ToggleIcon = ({ className = "", ...props }) => (
    <IconBase
        className={`
            ${className}
            transition-transform duration-300 
            group-data-[expanded=true]/sidebar:rotate-180
        `}
        {...props}
    >
        <path strokeLinecap="round" strokeLinejoin="round"
            d="M13 5l7 7-7 7M5 5l7 7-7 7" />
    </IconBase>
);