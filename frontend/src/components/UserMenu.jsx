// frontend/src/components/UserMenu.jsx (new and refactored)
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UserIcon, NavButton } from './NavHelpers';
import { LOGOUT_STYLE, NAV_BASE, NAV_HOVER, NAV_ITEM_BASE } from '../utils/styles';

 export default function UserMenu({ isMobile = false }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);    
    const { user, logoutUser } = useAuth();
    const navigate = useNavigate();
    const menuRef = useRef(null);

    const location = useLocation();  // Check if profile is active
    const isProfileActive = location.pathname.startsWith('/profile');

    // Close menu when clicking outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        /* Wrapper */        
        <div
            className={`
                relative flex items-center transition-all duration-200
                ${isMobile ? "flex-1 justify-center mx-1" : "w-full"}
            `}
            ref={menuRef}
        >
            {/* Trigger button */}
            <div className={`${NAV_ITEM_BASE} w-full`}>
                <NavButton 
                    icon={UserIcon}
                    label={user?.username || "Profile"}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    isMobile={isMobile}
                    isActive={isProfileActive}
                />
            </div>

            {/* Floating menu */}
            {isMenuOpen && (
                <div
                    className={`
                        absolute w-48 rounded-xl shadow-xl
                        bg-white border border-gray-100
                        dark:bg-gray-800 dark:border-gray-800 p-2
                        ${isMobile
                            ? "bottom-16 right-2"
                            : "left-full ml-3 bottom-0"
                        }
                    `}
                >                    
                    {/* Mobile Header */}
                    <div className="px-3 py-2 mb-1 border-b border-gray-100 dark:border-gray-900 md:hidden">
                        <p className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                            {user?.username}
                        </p>
                    </div>

                    {/* My Profile Link */}                    
                    <Link to={`/profile/${user.username}`}
                        onClick={() => setIsMenuOpen(false)}
                        className={`${NAV_BASE} ${NAV_HOVER} p-3 text-sm font-bold`}
                    >
                        <UserIcon className="w-5 h-5" />
                        My Profile
                    </Link>
                    

                    {/* Logout Button */}
                    <button
                        onClick={() => { logoutUser(); setIsMenuOpen(false); navigate('/'); }}
                        className={`
                            ${LOGOUT_STYLE}
                            mt-1
                        `}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                        </svg>
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}
