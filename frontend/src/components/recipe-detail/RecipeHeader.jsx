// frontend/src/components/recipe-detail/RecipeHeader.jsx

export default function RecipeHeader({recipe}) {
    return (
        <div className="w-full">
            {/* Main Recipe Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl
                aspect-square mb-6 bg-gray-100 dark:bg-gray-800
                border border-gray-100 dark:border-gray-700">
                <img 
                    src={recipe.image || '/no_image_available.png'} 
                    alt={recipe.title}
                    className={`w-full h-full transition-all duration-700 ${
                        recipe.image ?
                            'object-cover hover:scale-105' : 'object-contain p-16'
                    }`}
                    onError={(e) => { 
                        e.target.src = '/no_image_available.png';
                        e.target.className = "w-full h-full object-contain p-16";
                    }}
                />

                {/* Category Badge (e.g., 'Breakfast' or 'Vegan') */}
                {recipe.category && (
                    <span className="absolute top-4 left-4 bg-white/90
                        dark:bg-gray-900/90 backdrop-blur-md px-4 py-1 rounded-full
                        text-sm font-bold text-brand-orange shadow-sm">
                        {recipe.category}
                    </span>
                )}
            </div>
        </div>
    );
}