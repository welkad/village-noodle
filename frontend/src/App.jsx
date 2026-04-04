// frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useRecipes } from './hooks/useRecipes';
import { useSidebar } from './hooks/useSidebar';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
  const { recipes, loading, hasMore, loaderRef } = useRecipes();
  const { isExpanded, setIsExpanded } = useSidebar();

  return (
    <Router>
      <MainLayout isExpanded={isExpanded} setIsExpanded={setIsExpanded}>
        <Routes>
          {/* Home Route */}
          <Route
            path="/"
            element={
              <HomePage
                recipes={recipes}
                loading={loading}
                hasMore={hasMore}
                loaderRef={loaderRef}
              />
            }
          />
          {/* Login Route */}
          <Route path="/login" element={<Login />} />
          {/* Register Route */}
          <Route path="/register" element={<Register />}/>
          {/* Profile Page */}
          <Route path="/profile/:username" element={<ProfilePage />} />
          {/* Recipe Detail Page */}
          <Route path="/recipe/:id" element={<RecipeDetailPage />} />
          {/* Catch all */}
          <Route path="*" element={<NotFoundPage />}/>
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;
