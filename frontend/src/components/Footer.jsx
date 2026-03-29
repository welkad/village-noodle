// frontend/src/components/Footer.jsx

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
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
    );
}