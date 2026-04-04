// frontend/src/components/recipe-detail/RecipeActions.jsx
import { Heart, Share2, Printer } from 'lucide-react';

export default function RecipeActions ({recipe}) {
    return (
        <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 
            rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex space-x-6">
                {/* Share */}
                <button className="flex flex-col items-center group">
                    <Share2 className="w-6 h-6 text-gray-400 group-hover:text-blue-500
                        transition-colors" />
                    <span className="text-xs mt-1 text-gray-500">Share</span>
                </button>
                {/* Print */}
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700
                    rounded-full transition-colors">
                    <Printer className="w-6 h-6 text-gray-500" />
                    <span className="text-xs mt-1 text-gray-500">Print</span>
                </button>
                {/* Like */}
                <button className="flex flex-col items-center group">
                    <Heart className="w-6 h-6 text-gary-400 group-hover:text-red-500
                        transition-colors" />
                    <span className="text-xs mt-1 text-gray-500">
                        {recipe.likes_count}
                    </span>
                </button>
            </div>
        </div>
    );
}