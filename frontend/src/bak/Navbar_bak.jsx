// frontend/src/components/Navbar.jsx
import UserMenu from './UserMenu';
import {
  NAV_ITEM_ACTIVE,
  NAV_ITEM_BASE,
  NAV_ITEM_INACTIVE,
  SIDEBAR_ICON,
  TOOLTIP_ARROW,
  TOOLTIP_BOX,
  TOOLTIP_STYLE } from '../utils/styles';

const Navbar = ({ isExpanded, setIsExpanded, user, isLoggedIn, logoutUser }) => {
  const toggleSidebar = () => setIsExpanded(!isExpanded);
  const profileLabel = isLoggedIn ? (`"${user?.username}"` || 'Chef') : 'Login';
  const profileHref = isLoggedIn ? '/profile' : '/login';

  return (
    <aside
      data-expanded={isExpanded}
      className={`
        /* Mobile: on bottom */
        fixed bottom-0 left-0 w-full h-16 flex-row border-t z-50 flex

        /* Desktop: on left */
        md:fixed md:top-0 md:left-0 md:h-screen
        md:w-auto md:flex-col md:border-r md:border-t-0

        /* Width logic */
        ${isExpanded ? 'md:w-52' : 'md:w-16'}

        /* Shared styling */
        bg-gray-100 dark:bg-gray-950
        border-gray-200 dark:border-gray-800

        /* Transition logic */
        transition-[width,background-color] duration-300
        md:transition-none

        /* Only expand on toggle */
        md:data-[expanded=true]:transition-[width]
        md:data-[expanded=true]:duration-300
        md:data-[expanded=true]:ease-in-out
      `}
    >

      <nav className="
        flex flex-row md:flex-col
        flex-1 md:flex-none md:h-full
        justify-around md:justify-start items-center md:items-stretch
        gap-2 p-2 md:p-0 md:pb-4 md:pt-8
        min-h-0
      ">

        <NavItem icon={<HomeIcon />} label="Home" isExpanded={isExpanded} href="/" />
        <NavItem icon={<SearchIcon />} label="Search" isExpanded={isExpanded} href="/search" />
        <NavItem icon={<RandomIcon />} label="Random" isExpanded={isExpanded} href="/random" />
        {/* Only display add new item option if user is logged in */}
        {isLoggedIn && (
          <NavItem icon={<AddIcon />} label="Add New" isExpanded={isExpanded} href="/add-new" />
        )}

        {/* Profile & Toggle Section */}
        <div className="flex flex-1 flex-row md:flex-none md:flex-col md:mt-auto items-center md:items-stretch gap-2">

          {/* User Menu */}
          {isLoggedIn ? (
            <UserMenu
              isExpanded={isExpanded}
              UserIcon={UserIcon}
            />
          ) : (
            <NavItem
              icon={<UserIcon />}
              label="Login"
              isExpanded={isExpanded}
              href={"/login"}
            />
          )}

          {/* Toggle Icon - Desktop only */}
          <button
            onClick={toggleSidebar}
            className={SIDEBAR_ICON}>
            <div className="w-6 h-6 shrink-0 flex justify-center items-center">
              <ToggleIcon isExpanded={isExpanded} />
            </div>

            {/* Sliding label */}
            {isExpanded && (
              <span className="hidden md:block ml-2 font-medium whitespace-nowrap overflow-hidden">
                Collapse
              </span>
            )}

            {/* Tooltip box for toggle */}
            {!isExpanded && (
              <div className={TOOLTIP_BOX}>
                <div className={TOOLTIP_STYLE}>
                    Expand
                    {/* Tooltip arrow */}
                    <div className={TOOLTIP_ARROW} />
                </div>
              </div>
            )}
          </button>
        </div>
      </nav>
    </aside>
  );
};

// Helper component
const NavItem = ({ icon, label, isExpanded, href, active }) => (
    <a
      href={href}
      className={`
        ${NAV_ITEM_BASE}
        ${active ? NAV_ITEM_ACTIVE : NAV_ITEM_INACTIVE }
      `}
    >
      {/* Icon */}
      <div className="w-6 h-6 shrink-0 flex justify-center items-center">
        {icon}
      </div>

      {/* Label (when menu is expanded) */}
      <span
        className={`
          hidden md:block overflow-hidden whitespace-nowrap
          transition-all duration-300 ease-in-out
          ${isExpanded
            ? 'md:ml-2 md:opacity-100 md:max-w-xs'
            : 'md:opacity-0 md:max-w-0'}
        `}
      >
        {label}
      </span>

      {/* Tooltips (when menu is collapsed) */}
      {!isExpanded && (
        <div className={TOOLTIP_BOX}>
          {/* The Tooltip Box */}
          <div className={TOOLTIP_STYLE}>
            {label}

            {/* Tooltip arrow */}
            <div className={TOOLTIP_ARROW} />
            </div>
        </div>
      )}
    </a>
);

// SVGs
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const RandomIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"/></svg>);
const AddIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const LogoutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
    </svg>
);
const ToggleIcon = ({ isExpanded }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>;

export default Navbar;
