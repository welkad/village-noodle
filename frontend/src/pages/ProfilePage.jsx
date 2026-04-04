// frontend/src/pages/ProfilePage.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';
import { ArrowLeftIcon, PlusIcon } from '@heroicons/react/24/outline';
import { getHeaders } from '../utils/api';

export default function ProfilePage() {
    const { username } = useParams();
    const { user, authTokens } = useAuth();
    const navigate = useNavigate();

    const [profileData, setProfileData] = useState(null);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    const isOwnProfile = user?.username === username;

    useEffect(() => {
        if (!username || username == 'undefined') return;
        
        const fetchProfile = async () => {
            try {
                const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
                const response = await fetch(`${baseUrl}/api/profile/${username}/`, 
                    { headers: getHeaders(authTokens) });

                if (!response.ok) {
                    throw new Error("Profile not found");
                }
                const data = await response.json();
                setProfileData(data);
                setRecipes(data.recipes);
            } catch (err) {
                console.error("Failed to load profile", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [username, authTokens]);

    if (loading) return <div className="p-8 text-center">Loading Chef Profile...</div>;

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">
            {/* Profile Header */}
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Profile page for {username}
            </h2>

            {/* Profile Stats Container */}
            <div className="flex gap-8 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm
                border border-gray-100 dark:border-gray-800 mb-8"
            >
                <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Recipes</p>
                    <p className="text-xl font-bold text-brand-orange">{recipes.length}</p>
                </div>
                <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Following</p>
                    <p className="text-xl font-bold dark:text-white">{profileData?.following_count || 0}</p>
                </div>
                <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Followers</p>
                    <p className="text-xl font-bold dark:text-white">{profileData?.followers_count || 0}</p>
                </div>
            </div>

            {/* Actions Section */}
            <div className="mb-8">
                {isOwnProfile ? (
                    <button
                        onClick={() => navigate('/add-recipe')}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700
                            text-white px-4 py-2 rounded-lg font-bold transition-all
                            shadow-md hover:shadow-lg active:scale-95"
                    >
                        <PlusIcon className="w-5 h-5" />
                        Add New Recipe
                    </button>
                ) : (
                    <button
                        className="bg-brand-orange text-white px-6 py-2 rounded-lg
                            font-bold transition-all hover:bg-orange-600 active:scale-95"
                    >
                        {profileData?.is_following ? 'Unfollow' : 'Follow'}
                    </button>
                )}
            </div>

            {/* Recipes Grid */}
            <h3 className="text-xl font-bold mb-4 dark:text-gray-200">
                Recipes by {username}
            </h3>
            {recipes.length === 0 ? (
                <p className="text-gray-500 italic py-8">This chef hasn't shared any recipes yet...</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            )}

            {/* Return Button */}
            <button
                onClick={() => navigate(-1)}
                className="mt-12 flex items-center gap-2 text-gray-500 
                    hover:text-brand-orange transition-colors font-medium"
            >
                <ArrowLeftIcon className="w-5 h-5" />
                Return
            </button>
        </div>
    );
}