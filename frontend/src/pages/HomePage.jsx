// frontent/src/pages/HomePage.jsx
import React from 'react';
import RecipeCard from '../components/RecipeCard';

const HomePage = ({ recipes, loaderRef, loading, hasMore }) => {
    return (

    <div className="w-full mx-auto">
        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),384px))] justify-center gap-6 md:gap-8">
            {recipes.map((recipe, index) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
        </div>

        {/* Infinite Scroll Loader */}
        <div ref={loaderRef} className="flex justify-center py-16 min-h-[100px]">
            {loading && (
                <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-orange-600 font-medium">Fetching more recipes...</p>
                </div>
            )}
            {!hasMore && (
                <p className="text-gray-500 italic">No more recipes to show!</p>
            )}
        </div>
    </div>

    );
};

export default HomePage;
