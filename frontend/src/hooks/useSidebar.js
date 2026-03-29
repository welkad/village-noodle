// frontend/src/hooks/useSidebar.js
import { useState, useEffect } from 'react';

export const useSidebar = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsExpanded(false);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => setIsExpanded(prev => !prev);

    return { isExpanded, setIsExpanded, toggleSidebar };
};
