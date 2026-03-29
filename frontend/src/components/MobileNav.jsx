// frontend/src/components/MobileNav.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../config/navigation';
import { UserIcon } from './NavHelpers';
import { NAV_ITEM_ACTIVE, NAV_ITEM_BASE, NAV_ITEM_INACTIVE } from '../utils/styles';
import UserMenu from './UserMenu';

export default function MobileNav ({ isLoggedIn, user }) {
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
                    <Link
                        key={item.href}                        
                        to={item.href}
                        className={`
                            ${NAV_ITEM_BASE}
                            ${isActive(item.href) ? NAV_ITEM_ACTIVE : NAV_ITEM_INACTIVE}
                        `}
                    >                    
                        <Icon className="w-6 h-6"/>
                    </Link>
                );
            })}

            {/* Account Section */}            
            {isLoggedIn ? (                
                <UserMenu 
                    isMobile={true}
                    UserIcon={UserIcon} 
                    isExpanded={false}
                />            
            ) : (
                <Link to="/login"
                    className={`
                        ${NAV_ITEM_BASE}
                        ${isActive('/login') ? NAV_ITEM_ACTIVE : NAV_ITEM_INACTIVE}
                    `}
                >
                    <UserIcon className="w-6 h-6" />
                </Link>
            )}            
        </nav>
    );
}