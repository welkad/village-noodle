// frontend/src/components/RecipeCard.jsx
import {Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon, ShareIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid} from '@heroicons/react/24/solid';

export default function RecipeCard ({ recipe, onDelete }) {
    const { user } = useAuth();
    const isOwner = user?.username === recipe.user;

    // Helper for "Time Ago"
    const formattedDate = newDate(recipe.created_on).toLocaleDateString('en-US', {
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
                    className="block overflow-hidden h-48 bg-gray-100"
                >
                    <img
                        src={recipe.image || '/media/recipe_images/no_image_available.png'}
                        alt={recipe.title}
                        className="w-full h-full object-cover transition-transform
                            duration-500 group-hover:scale-105"
                    />
                </Link>

                {/* CARD BODY */}
                <div className="p-5">
                    <h5 className="text-lg font-bold truncate
                        text-gray-900 dark:text-white">
                        {recipe.title}
                    </h5>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        Posted by <span className="font-semibold text-brand-orange">
                        {recipe.user}</span>
                         • {formattedDate}
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2
                        mb-4 h-10">
                        {recipe.description || "No description provided."}
                    </p>
                </div>

                {/* ACTION ROW */}
                <div className="flex items-center gap-3 mb-4">
                    {/* SHARE */}
                    <button className="p-2 rounded-full border border-blue-100
                        text-blue-600 hover:bg-blue-50 transition-colors">
                        <ShareIcon className="w-4 h-4" />
                    </button>
                    {/* COMMENT */}
                    <Link to={`/recipe/${recipe-id}#comment-section`}
                        className="p-2 rounded-full border border-blue-100 text-blue-600
                            hover:bg-blue-50 transition-colors">
                        <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4" />
                    </Link>
                    {/* LIKE */}
                    <div className="flex items-center gap-2">
                        <button className={`p-2 rounded-full border transistion-colors ${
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
                </div>

                {/* FOOTER BUTTONS */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-50
                    dark:border-gray-800">
                    <Link to={`/recipe/${recipe.id}`}
                        className="text-xs font-bold px-4 py-2 bg-brand-orange/10
                            text-brand-orange rounded-lg hover:bg-brand-orange
                            hover:text-white transition-all">
                        View Recipe →
                    </Link>

                    {isOwner && (
                        <>
                            <Link to={`/edit-recipe/${recipe.id}`}
                                className="p-2 text-gray-400 hover:text-blue-600">
                                <PencilSquareIcon className="w-5 h-5" />
                            </Link>
                            <button
                                onClick={() => onDelete(recipe.id)}
                                className="p-2 text-gray-400 hover:text-red-600">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </>
                    )}
                </div>

        </div>
    );
}
