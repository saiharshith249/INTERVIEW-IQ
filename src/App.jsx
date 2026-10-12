import React from 'react';
import { useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { InterviewSetupPage } from './pages/InterviewSetupPage';
import { AIAvatarInterviewPage } from './pages/AIAvatarInterviewPage';
import { InterviewReportPage } from './pages/InterviewReportPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { CareerRecommendationPage } from './pages/CareerRecommendationPage';
import { ProfileResumePage } from './pages/ProfileResumePage';
import { InterviewHistoryPage } from './pages/InterviewHistoryPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ProjectModulesPage } from './pages/ProjectModulesPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  const { currentPage, toastMessage } = useApp();

  // Full-width pages without sidebar
  if (currentPage === 'landing') {
    return (
      <>
        <LandingPage />
        {toastMessage && (
          <div className="toast-banner">
            <span style={{ fontWeight: 700, color: toastMessage.type === 'success' ? '#34D399' : '#60A5FA', marginRight: '6px' }}>
              [{toastMessage.type === 'success' ? 'SUCCESS' : 'INFO'}]
            </span>
            <span>{toastMessage.message}</span>
          </div>
        )}
      </>
    );
  }

  if (currentPage === 'login') {
    return (
      <>
        <LoginPage />
        {toastMessage && (
          <div className="toast-banner">
            <span style={{ fontWeight: 700, color: toastMessage.type === 'success' ? '#34D399' : '#60A5FA', marginRight: '6px' }}>
              [{toastMessage.type === 'success' ? 'SUCCESS' : 'INFO'}]
            </span>
            <span>{toastMessage.message}</span>
          </div>
        )}
      </>
    );
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'setup':
        return <InterviewSetupPage />;
      case 'interview':
        return <AIAvatarInterviewPage />;
      case 'report':
        return <InterviewReportPage />;
      case 'skillgap':
        return <SkillGapPage />;
      case 'career':
        return <CareerRecommendationPage />;
      case 'profile':
        return <ProfileResumePage />;
      case 'history':
        return <InterviewHistoryPage />;
      case 'admin':
        return <AdminDashboardPage />;
      case 'modules':
        return <ProjectModulesPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="app-container">
      {/* Persistent Left Sidebar */}
      <Sidebar />

      {/* Main Content Layout */}
      <div className="main-layout">
        <Header />
        <main>{renderCurrentPage()}</main>
      </div>

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="toast-banner">
          <span style={{ fontWeight: 700, color: toastMessage.type === 'success' ? '#34D399' : '#60A5FA', marginRight: '6px' }}>
            [{toastMessage.type === 'success' ? 'SUCCESS' : 'INFO'}]
          </span>
          <span>{toastMessage.message}</span>
        </div>
      )}
    </div>
  );
}

export default App;
