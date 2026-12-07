import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PROFESSIONISTI } from './data/professionisti';

const LoStudioPage = lazy(() => import('./pages/LoStudioPage').then(({ LoStudioPage }) => ({ default: LoStudioPage })));
const ContattiPage = lazy(() => import('./pages/ContattiPage').then(({ ContattiPage }) => ({ default: ContattiPage })));
const ProfessionistiListPage = lazy(() => import('./pages/ProfessionistiListPage').then(({ ProfessionistiListPage }) => ({ default: ProfessionistiListPage })));
const ProfessionistaDetailPage = lazy(() => import('./pages/ProfessionistaDetailPage').then(({ ProfessionistaDetailPage }) => ({ default: ProfessionistaDetailPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then(({ PrivacyPolicyPage }) => ({ default: PrivacyPolicyPage })));
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage').then(({ CookiePolicyPage }) => ({ default: CookiePolicyPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(({ NotFoundPage }) => ({ default: NotFoundPage })));

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [activeHash, setActiveHash] = useState<string>(() => {
    if (typeof window !== 'undefined' && (window.location.pathname === '/' || window.location.pathname === '')) {
      return window.location.hash || '';
    }
    return '';
  });

  const scrollLockUntilRef = useRef<number>(0);
  const visibleSectionsRef = useRef<Record<string, boolean>>({});

  // Listen to browser forward/back buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setActiveHash(window.location.hash || '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track active section (#servizi, #professionisti) via IntersectionObserver (zero scroll-frame overhead)
  useEffect(() => {
    if (currentPath !== '/' && currentPath !== '') {
      visibleSectionsRef.current = {};
      setActiveHash('');
      return;
    }

    const serviziEl = document.getElementById('servizi');
    const professionistiEl = document.getElementById('professionisti');
    if (!serviziEl && !professionistiEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleSectionsRef.current[entry.target.id] = entry.isIntersecting;
        }

        if (Date.now() < scrollLockUntilRef.current) return;

        const nextHash = visibleSectionsRef.current.professionisti
          ? '#professionisti'
          : visibleSectionsRef.current.servizi
            ? '#servizi'
            : '';

        setActiveHash((prev) => (prev === nextHash ? prev : nextHash));
      },
      {
        rootMargin: '-140px 0px -65% 0px',
        threshold: 0,
      }
    );

    if (serviziEl) observer.observe(serviziEl);
    if (professionistiEl) observer.observe(professionistiEl);

    return () => {
      observer.disconnect();
      visibleSectionsRef.current = {};
    };
  }, [currentPath]);

  const navigateTo = (path: string) => {
    // Check if it's an in-page hash on Home
    if (path.startsWith('/#')) {
      const hashId = path.replace('/#', '');
      scrollLockUntilRef.current = Date.now() + 900;
      setActiveHash(`#${hashId}`);

      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          const el = document.getElementById(hashId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(hashId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    scrollLockUntilRef.current = Date.now() + 900;
    setActiveHash('');

    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (path === '/' || path === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Route Dispatcher
  const renderCurrentPage = () => {
    // 1. Home
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage 
          onNavigate={navigateTo} 
          onSelectProfessional={(slug) => navigateTo(`/professionisti/${slug}`)} 
        />
      );
    }

    // 2. Lo Studio
    if (currentPath === '/lo-studio' || currentPath === '/lo-studio/') {
      return (
        <LoStudioPage 
          onNavigate={navigateTo} 
          onSelectProfessional={(slug) => navigateTo(`/professionisti/${slug}`)} 
        />
      );
    }

    // 3. Contatti
    if (currentPath === '/contatti' || currentPath === '/contatti/') {
      return <ContattiPage onNavigate={navigateTo} />;
    }

    // 4. Professionisti List
    if (currentPath === '/professionisti' || currentPath === '/professionisti/') {
      return (
        <ProfessionistiListPage 
          onNavigate={navigateTo} 
          onSelectProfessional={(slug) => navigateTo(`/professionisti/${slug}`)} 
        />
      );
    }

    // 5. Individual Professional Detail
    if (currentPath.startsWith('/professionisti/')) {
      const slug = currentPath.replace('/professionisti/', '').replace(/\/$/, '');
      const prof = PROFESSIONISTI.find(p => p.slug === slug || (slug === 'giulia-concetta-gentile' && p.slug === 'giulia-gentile') || (slug === 'specialista-ortopedia-traumatologia' && p.id === 'prof-01-ortopedia'));
      if (prof) {
        return (
          <ProfessionistaDetailPage 
            professional={prof} 
            onNavigate={navigateTo}
            onBack={() => navigateTo('/professionisti')}
          />
        );
      }
      return <NotFoundPage onNavigate={navigateTo} />;
    }

    // 6. Privacy Policy
    if (currentPath === '/privacy-policy' || currentPath === '/privacy-policy/') {
      return <PrivacyPolicyPage onNavigate={navigateTo} />;
    }

    // 7. Cookie Policy
    if (currentPath === '/cookie-policy' || currentPath === '/cookie-policy/') {
      return <CookiePolicyPage onNavigate={navigateTo} />;
    }

    // 8. 404
    return <NotFoundPage onNavigate={navigateTo} />;
  };

  const activeNavPath = (currentPath === '/' || currentPath === '') && activeHash
    ? `/${activeHash}`
    : currentPath;

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f9fd] selection:bg-[#b3e5fc] selection:text-[#01579b]">
      <Header currentPath={activeNavPath} onNavigate={navigateTo} />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
          {renderCurrentPage()}
        </Suspense>
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
