// frontend/src/components/RecipeCard.jsx
import {Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon, ShareIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid} from '@heroicons/react/24/solid';

export default function RecipeCard ({ recipe, onDelete }) {
    const { user } = useAuth();
    const isOwner = user?.username === recipe.user;

    // Helper for "Time Ago" (replaces Django's smart_time)
    const formattedDate = new Date(recipe.created_on).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <div
            className="w-full max-w-[384px] bg-white dark:bg-gray-900 rounded-xl group
                shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col
                border border-gray-200 dark:border-gray-800"
        >
            {/* IMAGE CONTAINER */}
            <Link to={`/recipe/${recipe.id}`}
                className="overflow-hidden h-48 w-full bg-gray-200 dark:bg-gray-800
                    flex-none relative"
            >
                <img
                    src={recipe.image || 'media/recipe_images/no_image_available.png'}
                    alt={recipe.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform
                        duration-500 group-hover:scale-105"
                />
            </Link>

            {/* CARD BODY */}
            <div className="p-5">
                {/* TITLE */}                
                <h5 className="text-lg font-bold truncate text-gray-800 dark:text-white">
                    {recipe.title}
                </h5>
            
                {/* CHEF */}
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    Posted by
                    <Link to={`/profile/${recipe.user}`}
                        className="font-semibold text-brand-orange
                            hover:underline tracking-wider ml-1">
                        {recipe.user}
                    </Link>
                    <span className="mx-1">•</span>
                    {formattedDate}
                </p>
                {/* DESCRIPTION */}
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2
                    mb-4 h-10">
                    {recipe.description || "A delicious recipe waiting to be discovered."}
                </p>            

                {/* ACTION ROW */}
                <div className="flex items-center gap-3 mb-4">                    
                    {/* Share button */}
                    <button className="p-2 rounded-full border border-blue-100 text-blue-600
                        hover:bg-blue-50 transition-colors">
                        <ShareIcon className="w-4 h-4" />
                    </button>
                    
                    {/* Comment Link */}
                    <Link to={`/recipe/${recipe.id}#comment-section`}
                        className="p-2 rounded-full border border-blue-100 text-blue-600
                            hover:bg-blue-50 transition-colors">
                        <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4" />                        
                    </Link>

                    {/* Like Toggle */} 
                    <div className="flex items-center gap-2">
                        <button className={`p-2 rounded-full border transition-colors ${
                            recipe.is_liked
                            ? 'bg-red-50 border-red-200 text-red-600'
                            : 'border-red-100 text-red-500 hover:bg-red-50'
                            }`}>
                            {recipe.is_liked
                                ? <HeartIconSolid className="w-4 h-4" />
                                : <HeartIcon className="w-4 h-4" />
                            }
                        </button>
                        <span className="text-sm font-bold text-gray-500">
                            {recipe.likes_count}
                        </span>
                    </div>

                    {/* View Recipe Link */}
                    <div className="flex items-center gap-2 pt-4 border-t border-gray-50
                        dark:border-gray-800">
                        <Link to={`/recipe/${recipe.id}`}
                            className="text-xs font-bold px-4 py-2 bg-brand-orange/10
                                text-brand-orange rounded-lg hover:bg-brand-orange
                                hover:text-white transition-all">
                            View Recipe →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
