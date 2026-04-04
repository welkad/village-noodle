// frontend/src/components/recipe-detail/IngredientsInstructions.jsx

export default function IngredientsInstructions({ ingredients, instructions }) {
    if (!ingredients || !instructions) {
        return <div className="text-gray-500 italic">Preparing ingredients...</div>
    }

    const ingredientList = typeof ingredients === 'string'
        ? ingredients.split('\n')
        : [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t
            border-gray-100 dark:border-gray-800 pt-8">
            {/* Ingredients Column */}
            <div className="md:col-span-5">
                <h3 className="text-xl font-bold mb-4 flex items-center 
                    gap-2 dark:text-white">
                    <span className="text-brand-orange">🛒 Ingredients</span>
                </h3>
                <ul className="space-y-3">
                    {ingredients.split('\n').map((line, i) => line.trim() && (
                        <li key={i} className="flex items-center gap-3 
                            text-gray-700 dark:text-gray-300">
                            <input type="checkbox" className="w-5 h-5 rounded
                                border-gray-300 text-brand-orange 
                                focus:ring-brand-orange" />
                            {line}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Instructions Column */}
            <div className="md:col-span-7">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2
                    dark:text-white">
                    <span className="text-brand-orange">🍳 Instructions</span>
                </h3>
                <ol className="space-y-6">
                    {instructions.split('\n').map((step, i) => step.trim() && (
                        <li key={i} className="flex gap-4 group">
                            <span className="flex-none w-8 h-8 rounded-full
                                bg-orange-100 dark:bg-orange-900/30 
                                text-brand-orange flex items-center
                                justify-content-center font-bold">
                                {i + 1}
                            </span>
                            <p className="text-gray-700 dark:text-gray-300
                                leading-relaxed whitespace-pre-line pt-1">
                                {step}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}