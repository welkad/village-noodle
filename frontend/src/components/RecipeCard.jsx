// frontend/src/components/RecipeCard.jsx
import React from 'react';

const RecipeCard = ({ recipe }) => {
    return (
        <div
            className="w-full max-w-[384px] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
            >
            {/* Recipe Image */}
            <div className="h-48 w-full bg-gray-200 flex-none overflow-hidden">
                {recipe.image ? (
                <img
                    src={recipe.image}
                    alt={recipe.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                />
                ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 italic">
                    No Image
                </div>
                )}
            </div>

            {/* Recipe Card Content */}
            <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 truncate" title={recipe.title}>
                {recipe.title}
                </h2>
                <p className="text-gray-600 text-base line-clamp-3 mb-4 flex-grow">
                {recipe.description}
                </p>
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center text-sm font-semibold text-orange-600">
                View Recipe →
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
