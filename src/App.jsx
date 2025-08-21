import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/authContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ResumeBuilder from './pages/ResumeBuilder';
import Profile from './pages/profile';
import Templates from './pages/Templates';
import About from './pages/About';

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
};

const App = () => {
  useEffect(() => {
    // Add viewport meta tag for mobile responsiveness
    const viewport = document.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0';
    document.head.appendChild(viewport);

    // Disable inspect functionality
    const disableInspect = (e) => {
      if (e.button === 2) {
        e.preventDefault();
      }

      const forbiddenKeys = ['I', 'C', 'J', 'U'];
      if (e.ctrlKey && forbiddenKeys.includes(e.key.toUpperCase())) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', disableInspect);
    document.addEventListener('keydown', disableInspect);

    return () => {
      document.removeEventListener('contextmenu', disableInspect);
      document.removeEventListener('keydown', disableInspect);
      document.head.removeChild(viewport);
    };
  }, []);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-white">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route
                path="/templates"
                element={<Templates />}
              />
              <Route path="/about" element={<About />} />
              <Route
                path="/builder/:templateId"
                element={
                  <ProtectedRoute>
                    <div className="w-full overflow-x-hidden">
                      <ResumeBuilder />
                    </div>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;