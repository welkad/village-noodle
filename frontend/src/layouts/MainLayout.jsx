// frontend/src/layouts/MainLayout.jsx
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function MainLayout ({ children, isExpanded, setIsExpanded }) {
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

            {/* Outer wrapper */}
            <div
                className={`
                        flex flex-col flex-1 min-w-0 relative
                        transition-[margin] duration-300
                        ${isExpanded ? 'md:ml-52' : 'md:ml-16'}
                    `}
                >

                {/* Header */}
                <Header />

                {/* Main content */}
                <main className="flex-1 px-4 md:px-8 py-4 md:py-8">
                    <div className="mx-auto w-full">
                        {children}
                    </div>
                </main>

                {/* Footer */}
                <Footer />

            </div>
        </div>
    );
}
