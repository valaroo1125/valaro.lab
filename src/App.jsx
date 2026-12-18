import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import CookieConsent from '@/components/cookies/CookieConsent';
import { LanguageProvider } from '@/lib/LanguageContext';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Portfolio from './pages/Portfolio';
import PortfolioWebsites from './pages/portfolio/Websites';
import PortfolioResults from './pages/portfolio/Results';
import PortfolioExamples from './pages/portfolio/Examples';
import Services from './pages/Services';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{ background: "#050505" }}>
        <div className="w-8 h-8 border-4 border-white/10 border-t-white/60 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/portfolio/websites" element={<PortfolioWebsites />} />
      <Route path="/portfolio/results" element={<PortfolioResults />} />
      <Route path="/portfolio/examples" element={<PortfolioExamples />} />
      <Route path="/servicii" element={<Services />} />
      <Route path="/termeni-si-conditii" element={<Terms />} />
      <Route path="/politica-de-confidentialitate" element={<Privacy />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <LanguageProvider>
          <Router>
            <ScrollToTop />
            <AuthenticatedApp />
          </Router>
          <Toaster />
          <CookieConsent />
        </LanguageProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;
