// frontend/src/pages/Register.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState(null);
    const { registerUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);  // Clear error, if any

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match! Please try again.");
            return;
        }

        const result = await registerUser(formData.username, formData.email, formData.password);

        if (result.success) {
            navigate('/');
        } else {
            setError(result.message || "Registration failed. Please try again.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-full max-w-md p-8 bg-white dark:bg-gray-950 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800">

            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 text-center">
                Join <span className="text-orange-600">CookNook</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-8">Create your account to start saving recipes</p>

            <form onSubmit={handleSubmit} className="space-y-6">

            {/* Error Message (if any) */}
            {error && (
                <div className="p-3 text-sm text-red-500 bg-red-100/10 border border-red-500/50 rounded-lg text-center font-bold">
                    {error}
                </div>
            )}

            {/* Username */}
            <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Username</label>
                <input
                    type="text"
                    required
                    className="
                        w-full px-4 py-3 rounded-xl border transition-all outline-none
                        bg-white border-gray-200 text-gray-900 placeholder:text-gray-400
                        dark:bg-gray-900 dark:border-gray-800 dark:text-white dark:placeholder:text-gray-500
                        focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    placeholder="ChefMaster123"
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
            </div>

            {/* Email */}
            <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input
                    type="email"
                    required
                    className="
                        w-full px-4 py-3 rounded-xl border transition-all outline-none
                        bg-white border-gray-200 text-gray-900 placeholder:text-gray-400
                        dark:bg-gray-900 dark:border-gray-800 dark:text-white dark:placeholder:text-gray-500
                        focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    placeholder="chef@cooknook.com"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Password
                </label>
                <input
                    type="password" required
                    className="
                        w-full px-4 py-3 rounded-xl border transition-all outline-none
                        bg-white border-gray-200 text-gray-900 placeholder:text-gray-400
                        dark:bg-gray-900 dark:border-gray-800 dark:text-white dark:placeholder:text-gray-500
                        focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    placeholder="••••••••"
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
            </div>

            {/* Confirm Password */}
            <div>
                <label htmlFor="" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Confirm Password
                </label>
                <input
                    type="password" required
                    className="
                        w-full px-4 py-3 rounded-xl border transition-all outline-none
                        bg-white border-gray-200 text-gray-900 placeholder:text-gray-400
                        dark:bg-gray-900 dark:border-gray-800 dark:text-white dark:placeholder:text-gray-500
                        focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    placeholder="••••••••"
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                />
            </div>

            {/* Register button */}
            <button
                type="submit"
                className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold
                    rounded-xl shadow-lg shadow-orange-900/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    Create Account
            </button>
            </form>

            {/* Login link */}
            <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                    Already a member? <Link to="/login" className="text-orange-600 font-bold cursor-pointer hover:underline">Sign In</Link>
            </p>
        </div>
        </div>
    );
};

export default Register;
