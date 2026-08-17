import React, { useState, useEffect } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { SkinAnalysisPage } from './pages/SkinAnalysisPage';
import { SkinTwinProfilePage } from './pages/SkinTwinProfilePage';
import { RoutinePage } from './pages/RoutinePage';
import { RoutineReviewPage } from './pages/RoutineReviewPage';
import { ProductsPage } from './pages/ProductsPage';
import { IngredientAnalyzerPage } from './pages/IngredientAnalyzerPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { ProgressPage } from './pages/ProgressPage';
import { SafetyCenterPage } from './pages/SafetyCenterPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { SettingsPage } from './pages/SettingsPage';
import { authService } from './services';

export function App() {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [pageParams, setPageParams] = useState<any>(null);

  useEffect(() => {
    // Check if user is logged in
    const user = authService.getStoredUser();
    if (user) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('landing');
    }
  }, []);

  const handleNavigate = (page: string, params?: any) => {
    setPageParams(params || null);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'register':
        return <RegisterPage onNavigate={handleNavigate} />;
      case 'onboarding':
        return <OnboardingPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      case 'skin-analysis':
        return <SkinAnalysisPage onNavigate={handleNavigate} />;
      case 'skintwin':
        return <SkinTwinProfilePage onNavigate={handleNavigate} />;
      case 'routine':
        return <RoutinePage onNavigate={handleNavigate} />;
      case 'routine-review':
        return <RoutineReviewPage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} />;
      case 'ingredients':
        return <IngredientAnalyzerPage onNavigate={handleNavigate} />;
      case 'ai-assistant':
        return <AIAssistantPage initialQuery={pageParams?.initialQuery} />;
      case 'progress':
      case 'history':
        return <ProgressPage onNavigate={handleNavigate} />;
      case 'safety':
        return <SafetyCenterPage onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={handleNavigate} />;
      case 'settings':
        return <SettingsPage onNavigate={handleNavigate} />;
      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AppLayout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderPage()}
    </AppLayout>
  );
}

export default App;
