
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#020412';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f8fafc';
    }
  }, [theme]);

  // Handle body overflow based on view
  useEffect(() => {
    if (view === 'dashboard') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup on unmount (though App is the top level)
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [view]);

  if (view === 'dashboard') {
    return (
      <Dashboard 
        onExit={() => setView('landing')} 
        theme={theme} 
        onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} 
      />
    );
  }

  return <LandingPage onStart={() => setView('dashboard')} />;
};

export default App;
