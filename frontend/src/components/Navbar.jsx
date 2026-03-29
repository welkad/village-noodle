// frontend/src/components/Navbar.jsx
import { useEffect, useState } from 'react';
import MobileNav from './MobileNav';
import Sidebar from './Sidebar';

export default function Navbar (props) {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const desktop = window.innerWidth >= 768;
            setIsDesktop(prev => prev !== desktop ? desktop : prev);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return isDesktop
        ? <Sidebar {...props} />
        : <MobileNav {...props} />;
    
};