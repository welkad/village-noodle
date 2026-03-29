// frontend/src/components/MobileNav.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../config/navigation';
import { UserIcon } from './NavHelpers';
import { NAV_ITEM_ACTIVE, NAV_ITEM_BASE, NAV_ITEM_INACTIVE } from '../utils/styles';
import UserMenu from './UserMenu';

const MobileNav = ({ isLoggedIn, user }) => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    return (
        <nav className="
            fixed bottom-0 left-0 w-full h-16 bg-white dark:bg-gray-950
            border-t border-gray-200 dark:border-gray-800
            z-50 flex justify-around items-center px-4"
        >
            {/* MAIN NAV ITEMS */}
            {NAV_ITEMS.map(item => {
                if (item.requiresAuth && !user) return null;

                const Icon = item.icon;

                return (
                    <MobileLink
                        key={item.href}
                        to={item.href}
                        active={isActive(item.href)}
                    >
                        <Icon className="w-6 h-6"/>
                    </MobileLink>
                );
            })}

            {/* Account Section */}            
            {isLoggedIn ? (                
                <UserMenu
                    isExpanded={false}
                    UserIcon={UserIcon}
                    isMobile={true}
                />                
            ) : (
                <MobileLink to="/login" active={isActive('/login')}>
                    <UserIcon />
                </MobileLink>
            )}
            
        </nav>
    );
};

// Helper function to apply styles.js logic
const MobileLink = ({ to, active, children }) => (
    <Link to={to}
        className={`${NAV_ITEM_BASE} ${active ? NAV_ITEM_ACTIVE : NAV_ITEM_INACTIVE}`}
    >
    {/* Pass active state to icon if needed */}
        {React.cloneElement(children, {
            className: "w-6 h-6",
            active: active
        })}
    </Link>
);

export default MobileNav;