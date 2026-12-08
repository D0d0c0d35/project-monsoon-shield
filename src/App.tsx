import { useState, useEffect } from 'react';
import { Language, RainfallScenario, RiskFilter, Theme } from './types';
import { TRANSLATIONS } from './data/translations';
import { SAMPLE_HOTSPOTS } from './data/hotspots';
import { Navbar } from './components/Navbar';
import { HeroAndStory } from './components/HeroAndStory';
import { RiskMapDashboard } from './components/RiskMapDashboard';
import { AssistantSection } from './components/AssistantSection';
import { SafetyAndDirectory } from './components/SafetyAndDirectory';
import { CustomCursor } from './components/CustomCursor';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthView } from './components/AuthView';
import { ResidentDashboard } from './components/ResidentDashboard';
import { AuthorityConsole } from './components/AuthorityConsole';

type AppView = 'landing' | 'auth' | 'resident' | 'authority';

function AppContent() {
  const { user, role, loading } = useAuth();
  const [view, setView] = useState<AppView>('landing');
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'dark' ? 'dark' : 'light';
  });

  const [scenario, setScenario] = useState<RainfallScenario>('medium');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('all');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('civic-centre');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Redirect authenticated users from auth view to their role-appropriate dashboard
  useEffect(() => {
    if (!loading && user && view === 'auth') {
      setView(role === 'authority' || role === 'admin' ? 'authority' : 'resident');
    }
    if (!loading && !user && (view === 'resident' || view === 'authority')) {
      setView('auth');
    }
  }, [user, role, loading, view]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('monsoon-shield-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleResetDemo = () => {
    setScenario('medium');
    setRiskFilter('all');
    setSelectedHotspotId('civic-centre');
  };

  const handleOpenPortal = () => {
    if (!user) {
      setView('auth');
    } else if (role === 'authority' || role === 'admin') {
      setView('authority');
    } else {
      setView('resident');
    }
  };

  const portalLabel = !user
    ? 'Sign In'
    : role === 'authority' || role === 'admin'
    ? 'Authority Console'
    : 'Resident Portal';

  if (view === 'auth') {
    return <AuthView onBackToLanding={() => setView('landing')} />;
  }

  if (view === 'resident' && user) {
    return (
      <ResidentDashboard
        onBackToLanding={() => setView('landing')}
        onLanguageChange={setLanguage}
      />
    );
  }

  if (view === 'authority' && user && (role === 'authority' || role === 'admin')) {
    return <AuthorityConsole onBackToLanding={() => setView('landing')} />;
  }

  return (
    <div>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <CustomCursor />
      <Navbar
        t={t.nav}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenPortal={handleOpenPortal}
        portalLabel={portalLabel}
      />
      <main>
        <HeroAndStory
          hero={t.hero}
          story={t.story}
          howItWorks={t.howItWorks}
        />
        <RiskMapDashboard
          t={t.map}
          language={language}
          hotspots={SAMPLE_HOTSPOTS}
          scenario={scenario}
          onScenarioChange={setScenario}
          riskFilter={riskFilter}
          onRiskFilterChange={setRiskFilter}
          selectedHotspotId={selectedHotspotId}
          onSelectHotspot={setSelectedHotspotId}
          onResetDemo={handleResetDemo}
        />
        <AssistantSection
          t={t.assistant}
          mapT={t.map}
          language={language}
          hotspots={SAMPLE_HOTSPOTS}
          selectedHotspotId={selectedHotspotId}
          onSelectHotspot={setSelectedHotspotId}
          scenario={scenario}
          onScenarioChange={setScenario}
        />
        <SafetyAndDirectory
          safety={t.safety}
          directory={t.directory}
          report={t.report}
          about={t.about}
          footer={t.footer}
          nav={t.nav}
        />
      </main>
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
