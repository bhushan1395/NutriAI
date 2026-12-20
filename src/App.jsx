
import React, { useState, useEffect } from 'react';

import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate
} from 'react-router';

import Navbar from './components/Navbar';
import SharedMealPlan from './components/SharedMealPlan';
import HeroBanner from './components/HeroBanner';
import DailyTipCard from './components/DailyTipCard';
import HealthyRecipesShowcase from './components/HealthyRecipesShowcase';
import DailyTipsPage from './components/DailyTipsPage';
import HealthyRecipesPage from './components/HealthyRecipesPage';
import MealPlannerPage from './components/MealPlannerPage';
import NutritionToolsPage from './components/NutritionToolsPage';
import NutritionGuide from './components/NutritionGuide';
import Footer from './components/Footer';

import './App.css';

const tabRoutes = {
  home: '/',
  tips: '/daily-tips',
  recipes: '/recipes',
  planner: '/meal-planner',
  tools: '/nutrition-tools',
  guide: '/nutrition-guide'
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Preserve existing shared meal plan links
  const sharedHash = location.hash;
  const isSharedPlan = sharedHash.startsWith('#plan=');

  // Identify active navigation tab
  const currentPath =
    location.pathname.replace(/\/+$/, '').toLowerCase() || '/';

  const activeTab = isSharedPlan
    ? 'shared'
    : Object.keys(tabRoutes).find(
        (tab) => tabRoutes[tab] === currentPath
      ) || 'home';

  // Navigate using existing navbar and footer callbacks
  const handleSelectTab = (tab) => {
    if (Object.hasOwn(tabRoutes, tab)) {
      navigate(tabRoutes[tab]);
    }
  };

  // Scroll to top when changing pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // Preserve existing theme settings
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('nutrismart_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nutrismart_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <div className="nutrismart-app" data-theme={theme}>

      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="main-content-flow">

        {isSharedPlan ? (
          <SharedMealPlan hash={sharedHash} />
        ) : (
          <Routes>

            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <HeroBanner
                    onSelectTab={handleSelectTab}
                  />

                  <DailyTipCard />

                  <HealthyRecipesShowcase />
                </>
              }
            />

            {/* Daily Tips */}
            <Route
              path="/daily-tips"
              element={<DailyTipsPage />}
            />

            {/* Healthy Recipes */}
            <Route
              path="/recipes"
              element={<HealthyRecipesPage />}
            />

            {/* AI Meal Planner */}
            <Route
              path="/meal-planner"
              element={
                <MealPlannerPage
                  demoMode={import.meta.env.PROD}
                />
              }
            />

            {/* Nutrition Tools */}
            <Route
              path="/nutrition-tools"
              element={
                <NutritionToolsPage
                  onSelectTab={handleSelectTab}
                  demoMode={import.meta.env.PROD}
                />
              }
            />

            {/* Nutrition Guide */}
            <Route
              path="/nutrition-guide"
              element={<NutritionGuide />}
            />

            {/* Unknown routes redirect to Home */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>
        )}

      </main>

      <Footer onSelectTab={handleSelectTab} />

    </div>
  );
}
