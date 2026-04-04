// frontend/src/pages/RecipeDetailPage.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import RecipeHeader from '../components/recipe-detail/RecipeHeader';
import IngredientsInstructions from '../components/recipe-detail/IngredientsInstructions';
import CommentSection from '../components/recipe-detail/CommentSection';
import RecipeActions from '../components/recipe-detail/RecipeActions';

export default function RecipeDetailPage() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        setLoading(true);

        fetch(`${baseUrl}/api/recipes/${id}/`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Server responded with ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                console.log("SUCCESS! Data received:", data);
                setRecipe(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("FETCH FAILED:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="p-10 text-center text-gray-500">Simmering...</div>;

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left column: Image & Stats */}
                <div className="md:col-span-5">
                    <RecipeHeader recipe={recipe} />
                    <RecipeActions recipe={recipe} />
                </div>

                {/* Right column: Title & Comments */}
                <div className="md:col-span-7">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        {recipe.title}
                    </h1>
                    <p className="text-gray-500 mb-4">
                        Shared by
                        <span className="font-bold text-brand-orange ml-1">{recipe.user}</span>
                         • {new Date(recipe.created_on).toLocaleDateString()}
                    </p>
                    <blockquote className="italic text-lg text-gray-600 dark:text-gray-400
                        border-l-4 border-brand-orange pl-4 mb-8">
                            "{recipe.description}"
                    </blockquote>
                    <CommentSection recipeId={id} initialComments={recipe.comments} />
                </div>
            </div>

            <IngredientsInstructions
                ingredients={recipe.ingredients}
                instructions={recipe.instructions}
            />
        </div>
    );
}