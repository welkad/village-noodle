// frontend/src/config/navigation.js
import { HomeIcon, SearchIcon, RandomIcon, AddIcon } from '../components/NavHelpers';

export const NAV_ITEMS = [
    {
        label: "Home",
        href: "/",
        icon: HomeIcon,
    },
    {
        label: "Search",
        href: "/search",
        icon: SearchIcon,
    },
    {
        label: "Random",
        href: "/random",
        icon: RandomIcon,
    },
    {
        label: "Add-New",
        href: "/add-new",
        icon: AddIcon,
        requiresAuth: true,
    },
];

/** 
 * Future pages:
 *  {
        label: "Favorites",
        href: "/favorites",
        icon: HeartIcon,
        requiresAuth: true,
    },
 */