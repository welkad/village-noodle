// frontend/src/hooks/useRecipes.js
import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

export const useRecipes = () => {
    const [recipes, setRecipes] = useState([]);
    const [page, setPage] = useState(1);           // Track which page to fetch next
    const [hasMore, setHasMore] = useState(true);  // Stop fetching when we run out
    const [loading, setLoading] = useState(false);
    const { authTokens } = useAuth();
    const loaderRef = useRef(null);

    const fetchRecipes = useCallback(async (forcePage = null) => {
        const targetPage = forcePage || page;
        // If not forcing first page and no more data then stop
        if ((loading && forcePage !== 1) || (!hasMore && forcePage !==1)) return;

        setLoading(true);

        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        const djangoUrl = `${baseUrl}/api/recipes/?page=${targetPage}`;

        try {
            const headers = { 'Content-Type': 'application/json'};
            // Only add token if user is logged in
            const access = authTokens?.access;
            if (typeof access === "string" && access.length > 20) {
                headers['Authorization'] = `Bearer ${authTokens.access}`;
            }

            const response = await fetch(djangoUrl, { headers });

            if (response.status === 401) {
                setHasMore(false);
                setLoading(false);
                console.error("401 Unauthorized: Stopping infinite loop");
                return;
            }

            const data = await response.json();

            if (data?.results) {
                // Append new results to existing list
                setRecipes(prev => {
                    // Replace list if loading first page, otherwise append
                    if (targetPage === 1) return data.results;
                    // Create Set of existing IDs
                    const existingIds = new Set(prev.map(recipe => recipe.id));
                    // Only add recipes that are NOT in the Set
                    const newRecipes = data.results.filter(
                        recipe => !existingIds.has(recipe.id)
                    );
                    return [...prev, ...newRecipes];
                });

                // Update the next page number; unless 'next' is null
                if (data.next) {
                    setPage(targetPage + 1);  // or data.next ?
                } else {
                    setHasMore(false);
                }
            }
        } catch (error) {
            console.error("Error fetching recipes:", error);
            setHasMore(false);  // Stop fetch on server fail
        } finally {
            setLoading(false);
        }
    }, [page, loading, hasMore, authTokens]);  // Re-calculate when these change

    // Reset state when logging in/out so permissions refresh (e.g. Edit)
    useEffect(() => {
        setRecipes([]);
        setPage(1);
        setHasMore(true);
        setLoading(false);
        fetchRecipes(1);
    }, [authTokens]);

    // Infinite scroll logic
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                // If bottom DIV visible and not currently loading...
                if (entries[0].isIntersecting && hasMore && !loading) {
                    fetchRecipes();
                }
            },
            { threshold: 0.1 } // Adjust between 0.1 and 1.0
        );
        if (loaderRef.current) {
            observer.observe(loaderRef.current);
        }
        return () => observer.disconnect();
    }, [loading, hasMore, page]);

    return { recipes, loading, hasMore, loaderRef };
};
