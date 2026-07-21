import React from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import LandingPage from './components/landing/LandingPage';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ForgotPassword from './components/auth/ForgotPassword';
import ResetPassword from './components/auth/ResetPassword';
import DashboardLayout from './components/dashboard/DashboardLayout';
import Overview from './components/dashboard/pages/Overview';
import Goals from './components/dashboard/pages/Goals';
import DashboardRoadmap from './components/dashboard/pages/Roadmap';
import CompanyTracker from './components/dashboard/pages/CompanyTracker';
import StudyPlanner from './components/dashboard/pages/StudyPlanner';
import ResumeAnalyzer from './components/dashboard/pages/ResumeAnalyzer';
import CodingProfiles from './components/dashboard/pages/CodingProfiles';
import DashboardResources from './components/dashboard/pages/Resources';
import AIMentor from './components/dashboard/pages/AIMentor';
import Profile from './components/dashboard/pages/Profile';
import Settings from './components/dashboard/pages/Settings';
import Companies from './components/Companies';
import Resources from './components/Resources';
import Roadmaps from './components/Roadmaps';
import CompanyAIAssistant from './components/CompanyAIAssistant';
import { companyList } from './components/companyData';
import OnboardingFlow from './components/onboarding/OnboardingFlow';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (user.onboardingCompleted === false) {
    return <Navigate to="/onboarding" replace />;
  }
  
  return children;
};

// Route specifically for Onboarding
const OnboardingRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (user.onboardingCompleted === true) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Helper functions to pass down to Navbar (since it expects these props currently)
  const handleHomeClick = () => navigate('/');
  const handleLoginClick = () => navigate('/login');
  const handleSignupClick = () => navigate('/register');
  const handleCompaniesClick = () => navigate('/companies');
  const handleResourcesClick = () => navigate('/resources');
  const handleRoadmapsClick = () => navigate('/roadmaps');
  const handleAIMentorClick = () => navigate('/ai-mentor');
  const handleDashboardClick = () => navigate('/dashboard');
  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  // Determine active page for Navbar compatibility
  const getActivePage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    return path.substring(1); // removes leading slash
  };

  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname) || location.pathname.startsWith('/reset-password');
  const isOnboarding = location.pathname.startsWith('/onboarding');
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {!isDashboard && !isAuthPage && !isOnboarding && (
        <Navbar
          activePage={getActivePage()}
          onHomeClick={handleHomeClick}
          onCompaniesClick={handleCompaniesClick}
          onResourcesClick={handleResourcesClick}
          onRoadmapsClick={handleRoadmapsClick}
          onAIMentorClick={handleAIMentorClick}
          onDashboardClick={handleDashboardClick}
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
          onLogoutClick={handleLogout}
          isAuthenticated={Boolean(user)}
        />
      )}
      <main className={!isDashboard && !isAuthPage && !isOnboarding && location.pathname !== '/' ? 'pt-20 min-h-screen' : 'min-h-screen'}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <LandingPage onStart={handleSignupClick} onExplore={handleRoadmapsClick} />
              </motion.div>
            } />
            
            <Route path="/onboarding" element={
              <OnboardingRoute>
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                  <OnboardingFlow />
                </motion.div>
              </OnboardingRoute>
            } />
            <Route path="/login" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <Login />
              </motion.div>
            } />
            <Route path="/register" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <Register />
              </motion.div>
            } />
            <Route path="/forgot-password" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <ForgotPassword />
              </motion.div>
            } />
            <Route path="/reset-password/:resetToken" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <ResetPassword />
              </motion.div>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                  <DashboardLayout />
              </ProtectedRoute>
            }>
               <Route index element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><Overview /></motion.div>} />
               <Route path="goals" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><Goals /></motion.div>} />
               <Route path="roadmap" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><DashboardRoadmap /></motion.div>} />
               <Route path="company-tracker" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><CompanyTracker /></motion.div>} />
               <Route path="study-planner" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><StudyPlanner /></motion.div>} />
               <Route path="resume-analyzer" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><ResumeAnalyzer /></motion.div>} />
               <Route path="coding-profiles" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><CodingProfiles /></motion.div>} />
               <Route path="resources" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><DashboardResources /></motion.div>} />
               <Route path="mentor" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><AIMentor /></motion.div>} />
               <Route path="mock-interview" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><AIMentor /></motion.div>} />
               <Route path="profile" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><Profile /></motion.div>} />
               <Route path="settings" element={<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}><Settings /></motion.div>} />
            </Route>

            <Route path="/companies" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <Companies onBack={handleHomeClick} />
              </motion.div>
            } />
            <Route path="/resources" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <Resources />
              </motion.div>
            } />
            <Route path="/roadmaps" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <Roadmaps />
              </motion.div>
            } />
            <Route path="/ai-mentor" element={
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
                <div className="bg-slate-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
                  <AIMentor />
                </div>
              </motion.div>
            } />
            
            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
