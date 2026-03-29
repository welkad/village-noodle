// frontend/src/components/Sidebar.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { NAV_ITEMS } from '../config/navigation';
import { NavButton, NavItem, UserIcon, ToggleIcon } from './NavHelpers';
import UserMenu from './UserMenu';

export default function Sidebar() {    
    const [expanded, setExpanded] = useState(false);
    const { user } = useAuth();

    return (
        <aside
            data-expanded={expanded}
            className={`
                fixed top-0 left-0
                group/sidebar z-40 h-screen w-16 
                md:transition-[width] md:duration-300 md:ease-in-out
                ${expanded ? 'md:w-52' : 'md:w-16'}
                hidden md:flex md:flex-col
                bg-gray-100 dark:bg-gray-950
                border-r border-gray-200 dark:border-gray-800
            `}
        >
            {/* MAIN NAV */}
            <nav className="flex flex-col gap-2 pt-8 px-2">
                {NAV_ITEMS.map(item => {
                    if (item.requiresAuth && !user) return null;
                    const Icon = item.icon;
                    return (
                        <NavItem 
                            key={item.href}
                            icon={Icon}
                            label={item.label}
                            href={item.href}
                        />
                    );
                })}
            </nav>

            {/* Push account items to bottom */}
            <div className="flex-1" />

            {/* ACCOUNT AREA */}
            <div className="flex flex-col gap-2 px-2 pb-4">
                {user ? (
                    <UserMenu 
                        isExpanded={expanded}
                        UserIcon={UserIcon}
                    />
                ) : (
                    <NavItem 
                        icon={UserIcon}
                        label="Login"
                        href="/login" />
                )}

                {/* TOGGLE ICON */}
                <NavButton
                    icon={ToggleIcon}
                    label={expanded ? "Collapse" : "Expand"}
                    onClick={() => setExpanded(v => !v)}
                />
            </div>
        </aside>
    );
}
