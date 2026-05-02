import React, { useState } from 'react';
import NavBar from './components/NavBar';
import LandingPage from './pages/LandingPage';
import FeedPage from './pages/FeedPage';
import PostPage from './pages/PostPage';
import WritePage from './pages/WritePage';
import DashboardPage from './pages/DashboardPage';
import NotificationsPage from './pages/NotificationsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AuthPage from './pages/AuthPage';

export default function App() {
  const [page, setPage] = useState('landing');

  const renderPage = () => {
    switch (page) {
      case 'landing':       return <LandingPage       setPage={setPage} />;
      case 'feed':          return <FeedPage           setPage={setPage} />;
      case 'post':          return <PostPage           setPage={setPage} />;
      case 'write':         return <WritePage />;
      case 'dashboard':     return <DashboardPage />;
      case 'notifications': return <NotificationsPage />;
      case 'analytics':     return <AnalyticsPage />;
      case 'auth':          return <AuthPage           setPage={setPage} />;
      default:              return <LandingPage       setPage={setPage} />;
    }
  };

  return (
    <div className="app">
      <NavBar page={page} setPage={setPage} />
      {renderPage()}
    </div>
  );
}
