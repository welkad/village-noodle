// frontend/src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authTokens, setAuthTokens] = useState(() =>
        localStorage.getItem('authTokens')
            ? JSON.parse(localStorage.getItem('authTokens'))
            : null
    );
    const [loading, setLoading] = useState(true);

    const loginUser = async (username, password) => {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/token/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();

        if (response.status === 200) {
            setAuthTokens(data);
            setUser(jwtDecode(data.access));
            localStorage.setItem('authTokens', JSON.stringify(data));
            return { success: true };
        } else {
            return { success: false, message: 'Invalid Credentials' }
        }
    };

    const logoutUser = () => {
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem('authTokens');
    };

    const registerUser = async (username, email, password) => {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/register/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        if (response.status === 201) {
            await loginUser(username, password); // Automatically login new user
            return { success: true };
        } else {
            const data = await response.json();
            const errorMessage = data.username || data.email || data.detail || "Registration failed";
            return { success: false, message: errorMessage };
        }
    };

    // Refresh access token
    const refreshToken = useCallback (async () => {
        if (!authTokens?.refresh) {
            logoutUser();
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/token/refresh/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh: authTokens.refresh })
            });

            const data = await response.json();

            if (response.status === 200) {
                const updatedTokens = {
                    access: data.access,
                    refresh: authTokens.refresh // same refresh token
                };

                setAuthTokens(updatedTokens);
                setUser(jwtDecode(data.access));
                localStorage.setItem('authTokens', JSON.stringify(updatedTokens));
            } else {
                logoutUser();
            }
        } catch (err) {
            logoutUser();
        }
    }, [authTokens]);  // Only refresh if tokens change

    // Auto-refresh timer
    useEffect(() => {
        if (!authTokens?.access) {
            setLoading(false);
            return;
        }

        try {
            const decoded = jwtDecode(authTokens.access);
            const now = Date.now() / 1000;

            if (decoded.exp < now) {
                // Refresh immediately if token already expired
                refreshToken();
                // setLoading(false);
                // return;
            } else {
                setUser(decoded);
                // Refresh 30 seconds before expiration
                const expiresIn = decoded.exp - now;
                const refreshTime = (expiresIn - 30) * 1000;

                const timer = setTimeout(refreshToken, refreshTime);

                setLoading(false);
                return () => clearTimeout(timer);
            }
        } catch (err) {
            // Clear invalid token
            console.error("Invalid token found, logging out...");
            logoutUser();
            setLoading(false);
        }
    }, [authTokens, refreshToken]);

    return (
        <AuthContext.Provider value={{
            user,
            authTokens,
            loginUser,
            logoutUser,
            registerUser,
            isLoggedIn: !!user
        }}>
            {loading ? null : children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
