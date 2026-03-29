// frontend/src/layouts/MainLayout.jsx
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useDarkMode } from '../hooks/useDarkMode';
import { useAuth } from '../context/AuthContext';

const MainLayout = ({ children, isExpanded, setIsExpanded }) => {
    const currentYear = new Date().getFullYear();  // For footer
    const [isDark, setIsDark] = useDarkMode();
    const { user, logoutUser, isLoggedIn } = useAuth();

    return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 w-full transition-colors duration-300">
    <Navbar
        isExpanded={isExpanded}
        setIsExpanded={setIsExpanded}
        isLoggedIn={isLoggedIn}
        logoutUser={logoutUser}
        user={user}
    />

    <div className={`
        flex flex-col flex-1 min-w-0 relative
        transition-[margin] duration-300 ease-in-out
        ${isExpanded ? 'md:ml-52' : 'md:ml-16' }
    `}>

    {/* Header */}
    <header
        className="
            sticky top-0 z-30 w-full
            bg-white/80 dark:bg-gray-950/80
            backdrop-blur-md border-b border-gray-200 dark:border-gray-800
            px-4 h-20 md:h-28 flex items-center"
    >
        <div className={"w-full flex items-center justify-between"}>

            {/* 1. LEFT BOX: Balances the right side on desktop */}
            <div className="flex-1 flex items-center justify-start">
                <div className="w-10 h-10 md:hidden"></div>
                <div className="hidden md:block"></div>
            </div>

            {/* 2. CENTER BOX: Priority Title & Subtitle */}
            <div className="flex-none flex flex-col items-center justify-center text-center px-6">
                <h1 className="whitespace-nowrap text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    CookNook <span className="text-brand-orange">Recipes</span>
                </h1>

                {/* Subtitle - Now visible on all but the absolute smallest screens */}
                <p className="text-gray-500 dark:text-gray-400 font-bold text-[10px] md:text-xs whitespace-nowrap mt-1">
                    Your personal recipe vault
                </p>
            </div>

            {/* 3. RIGHT BOX: Controls synced to Sidebar transition */}
            <div className="flex-1 flex items-center justify-end gap-2 md:gap-4">

                {/* Dark Mode Toggle */}
                <button
                    onClick={() => setIsDark(!isDark)}
                    className="p-2 md:p-3 rounded-full transition-colors text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    aria-label="Toggle Theme"
                >
                    {/* Icons: Forcing bright colors in dark mode */}
                    {isDark ? (
                        <SunIcon size="w-6 h-6 md:w-7 h-7" className="text-orange-400 fill-orange-400/10" />
                    ) : (
                        <MoonIcon size="w-6 h-6 md:w-7 h-7" className="text-gray-600 fill-gray-100" />
                    )}
                </button>

                {/* Auth Section: Hides at 'md' to match Sidebar transition */}
                <div className="hidden md:flex items-center gap-4 border-l border-gray-200 dark:border-gray-800 ml-2 pl-4">
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" className="text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-orange-600 transition-colors">
                                Login
                            </Link>
                            <Link to="/register" className="px-4 py-2 text-sm font-bold text-white bg-orange-600 rounded-xl whitespace-nowrap shadow-lg shadow-orange-900/20">
                                Join
                            </Link>
                        </>
                    ) : (
                        <div className="text-start leading-tight whitespace-nowrap">
                            <span className="text-[10px] font-bold text-gray-500 uppercase block">Chef</span>
                            <span className="text-sm font-extrabold text-gray-900 dark:text-white">
                                {user?.username}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </header>

    {/* Main Content */}
    <main className="flex-1 px-4 md:px-8 py-4 md:py-8">
        {children}
    </main>

    {/* Footer */}
    <footer className="
        sticky z-30
        bottom-16 md:bottom-0
        bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800
        hidden md:flex py-4 px-8">
        <div className="w-full mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <p>&copy; {currentYear} CookNook. Built for foodies.</p>
            <div className="flex gap-6">
                <span className="hover:text-orange-600 cursor-pointer transition-colors">Privacy Policy</span>
            </div>
        </div>
    </footer>

    </div>
    </div>
    );
};

// Quick icons
const SunIcon = ({ size = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
);
const MoonIcon = ({ size = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
    </svg>
);

export default MainLayout;
