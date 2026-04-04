// frontend/src/pages/NotFoundPage.jsx
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="p-8 text-gray-800 dark:text-gray-300">
            <div>
                <h1 className="text-2xl font-bold">Oops!!!</h1>
                <p>404 - Page Not Found</p>
            </div>

            {/* Return Button */}
            <button
                onClick={() => navigate(-1)}
                className="mt-8 flex items-center gap-2 text-gray-500 
                    hover:text-brand-orange transition-colors font-medium"
            >
                <ArrowLeftIcon className="w-5 h-5" />
                Return
            </button>
        </div>
    );
}