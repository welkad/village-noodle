// frontend/src/components/RecipeCard.jsx
import {Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon, ShareIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid} from '@heroicons/react/24/solid';

export default function RecipeCard ({ recipe, onDelete }) {
    const { user } = useAuth();
    const isOwner = user?.username === recipe.user;

    // Helper for "Time Ago"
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
                    src={recipe.image || '/media/recipe_images/no_image_available.png'}
                    alt={recipe.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform
                        duration-500 group-hover:scale-105"
                />
            </Link>

            {/* CARD BODY */}
            <div className="p-6 flex flex-col grow">
                {/* TITLE */}
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold truncate flex-1
                        text-gray-800 dark:text-white">
                        {recipe.title}
                    </h2>
                    {/* Like Count Badge */}
                    <div className="flex items-center gap-1 text-gray-500 text-sm
                        font-bold ml-2">
                        <span>{recipe.likes_count || 0}</span>
                        <HeartIconSolid className="w-4 h-4 text-red-400" />
                    </div>
                </div>
                {/* CHEF */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    Posted by
                    <Link to={`/profile/${recipe.user}`}
                        className="font-semibold text-brand-orange uppercase
                            hover:underline tracking-wider ml-1">
                        {recipe.user}
                    </Link>
                    <span className="mx-1">•</span>
                    {formattedDate}
                </p>
                {/* DESCRIPTION */}
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3
                    mb-4 grow">
                    {recipe.description || "A delicious recipe waiting to be discovered."}
                </p>            

                {/* ACTION ROW */}
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800
                    flex items-center justify-between">                
                    <div className="flex gap-3">
                        {/* Like Toggle */}                        
                        <button className={`transition-colors ${recipe.is_liked ?
                            'text-red-600' : 'text-gray-400 hover:text-red-500'
                        }`}>
                            {recipe.is_liked
                                ? <HeartIconSolid className="w-5 h-5" />
                                : <HeartIcon className="w-5 h-5" />
                            }
                        </button>
                        {/* Comment Link */}
                        <Link to={`/recipe/${recipe.id}#comment-section`}
                            className="text-gray-400 hover:text-blue-500">
                            <ChatBubbleOvalLeftEllipsisIcon className="w-5 h-5" />
                        </Link>                        
                        {/* Share button */}
                        <button className="text-gray-400 hover:text-blue-400
                            transition-colors">
                            <ShareIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* FOOTER BUTTONS */}
                    <div className="flex items-center gap-2">
                        {isOwner && (
                            <>
                                <Link to={`/edit-recipe/${recipe.id}`}
                                    className="text-gray-400 hover:text-green-600">
                                    <PencilSquareIcon className="w-5 h-5" />
                                </Link>
                                <button
                                    onClick={() => onDelete(recipe.id)}
                                    className="p-2 text-gray-400 hover:text-red-600">
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </>
                        )}
                        <Link to={`/recipe/${recipe.id}`}
                            className="text-sm font-bold text-brand-orange
                                hover:translate-x-1 transition-transform">
                            View Recipe →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
