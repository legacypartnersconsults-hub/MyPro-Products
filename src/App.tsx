/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSuite from './components/ProductSuite';
import DemoRequestForm from './components/DemoRequestForm';
import Footer from './components/Footer';
import MyProMarketWebsite from './components/MyProMarketWebsite';
import MyProMarketSignIn from './components/MyProMarketSignIn';
import MyProMarketPortal from './components/MyProMarketPortal';
import MyProReadyHubWebsite from './components/MyProReadyHubWebsite';
import MyProReadyHubBrandAssetsPage from './components/MyProReadyHubBrandAssetsPage';
import MyProProductsBrandPage from './components/MyProProductsBrandPage';
import MyProMarketBrandPage from './components/MyProMarketBrandPage';
import MyProClaimAssistBrandPage from './components/MyProClaimAssistBrandPage';
import MyProClaimAssistWebsite from './components/MyProClaimAssistWebsite';
import MyProCRMWebsite from './components/MyProCRMWebsite';
import PartnersPage from './components/PartnersPage';
import ResourcesPage from './components/ResourcesPage';

export default function App() {
  const [demoFormOpen, setDemoFormOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState<string>('');
  const [preselectedAudience, setPreselectedAudience] = useState<string>('');
  const [activeView, setActiveView] = useState<'corporate' | 'market' | 'readyhub' | 'readyhub-brand' | 'brand' | 'market-brand' | 'claimassist' | 'claimassist-brand' | 'crm' | 'partners' | 'resources' | 'signin' | 'portal'>(() => {
    // Basic path-based detection on load
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path === '/market' || path === '/market/') return 'market';
      if (path === '/claimassist' || path === '/claimassist/') return 'claimassist';
      if (path === '/crm' || path === '/crm/') return 'crm';
      if (path === '/market/brand' || path === '/market/brand/') return 'market-brand';
      if (path === '/claimassist/brand' || path === '/claimassist/brand/') return 'claimassist-brand';
      if (path === '/brand' || path === '/brand/') return 'brand';
      if (path === '/partners' || path === '/partners/') return 'partners';
      if (path === '/resources' || path === '/resources/') return 'resources';
      if (path.startsWith('/readyhub/brand-assets')) return 'readyhub-brand';
      if (path === '/readyhub' || path.startsWith('/readyhub')) return 'readyhub';
    }
    return 'corporate';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/market' || path === '/market/') {
        setActiveView('market');
      } else if (path === '/claimassist' || path === '/claimassist/') {
        setActiveView('claimassist');
      } else if (path === '/crm' || path === '/crm/') {
        setActiveView('crm');
      } else if (path === '/claimassist/brand' || path === '/claimassist/brand/') {
        setActiveView('claimassist-brand');
      } else if (path === '/market/brand' || path === '/market/brand/') {
        setActiveView('market-brand');
      } else if (path === '/brand' || path === '/brand/') {
        setActiveView('brand');
      } else if (path === '/partners' || path === '/partners/') {
        setActiveView('partners');
      } else if (path === '/resources' || path === '/resources/') {
        setActiveView('resources');
      } else if (path.startsWith('/readyhub/brand-assets')) {
        setActiveView('readyhub-brand');
      } else if (path === '/readyhub' || path.startsWith('/readyhub')) {
        setActiveView('readyhub');
      } else {
        setActiveView('corporate');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenDemoForm = (productId?: string, audienceId?: string) => {
    setPreselectedProduct(productId || '');
    setPreselectedAudience(audienceId || '');
    setDemoFormOpen(true);
  };

  const handleNavigateToSection = (sectionId: string) => {
    // From the Partners or Resources page, go back to the home page first,
    // then scroll once its sections have rendered.
    if (activeView !== 'corporate') {
      window.history.pushState({}, '', '/');
      setActiveView('corporate');
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenPage = (page: 'partners' | 'resources') => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState({}, '', `/${page}`);
    setActiveView(page);
  };

  const handleLaunchPortal = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState({}, '', '/market');
    setActiveView('market');
  };

  const handleLaunchReadyHub = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState({}, '', '/readyhub');
    setActiveView('readyhub');
  };

  const handleLaunchClaimAssist = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState({}, '', '/claimassist');
    setActiveView('claimassist');
  };

  const handleLaunchCRM = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState({}, '', '/crm');
    setActiveView('crm');
  };

  const handleBackToCorporate = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState({}, '', '/');
    setActiveView('corporate');
  };

  if (activeView === 'market') {
    return (
      <>
        <MyProMarketWebsite 
          onBackToCorporate={handleBackToCorporate} 
          onRequestDemo={(p, a) => handleOpenDemoForm(p, a)} 
          onLaunchApp={() => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            setActiveView('signin');
          }}
        />
        <DemoRequestForm
          isOpen={demoFormOpen}
          onClose={() => setDemoFormOpen(false)}
          preselectedProductId={preselectedProduct}
          preselectedAudienceId={preselectedAudience}
          isMarketOnly={true}
        />
      </>
    );
  }

  if (activeView === 'claimassist') {
    return <MyProClaimAssistWebsite onBackToCorporate={handleBackToCorporate} />;
  }

  if (activeView === 'crm') {
    return <MyProCRMWebsite onBackToCorporate={handleBackToCorporate} />;
  }

  if (activeView === 'claimassist-brand') {
    return <MyProClaimAssistBrandPage />;
  }

  if (activeView === 'market-brand') {
    return <MyProMarketBrandPage />;
  }

  if (activeView === 'brand') {
    return <MyProProductsBrandPage />;
  }

  if (activeView === 'readyhub-brand') {
    return <MyProReadyHubBrandAssetsPage />;
  }

  if (activeView === 'readyhub') {
    return (
      <>
        <MyProReadyHubWebsite 
          onBackToCorporate={handleBackToCorporate} 
          onRequestDemo={(p) => handleOpenDemoForm(p)} 
        />
        <DemoRequestForm
          isOpen={demoFormOpen}
          onClose={() => setDemoFormOpen(false)}
          preselectedProductId={preselectedProduct}
          preselectedAudienceId={preselectedAudience}
        />
      </>
    );
  }

  if (activeView === 'signin') {
    return (
      <MyProMarketSignIn 
        onSignInSuccess={() => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          setActiveView('portal');
        }}
        onBackToWebsite={() => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          setActiveView('market');
        }}
      />
    );
  }

  if (activeView === 'portal') {
    return (
      <MyProMarketPortal 
        onBackToCorporate={() => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          setActiveView('market');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      
      {/* 1. Header Navigation Bar */}
      <Navbar
        onRequestDemo={(p, a) => handleOpenDemoForm(p, a)}
        onNavigateToSection={handleNavigateToSection}
        onLaunchPortal={handleLaunchPortal}
        onLaunchReadyHub={handleLaunchReadyHub}
        onLaunchClaimAssist={handleLaunchClaimAssist}
        onLaunchCRM={handleLaunchCRM}
        onOpenPartners={() => handleOpenPage('partners')}
        onOpenResources={() => handleOpenPage('resources')}
        activePage={activeView === 'partners' || activeView === 'resources' ? activeView : undefined}
      />

      {activeView === 'partners' ? (
        <PartnersPage />
      ) : activeView === 'resources' ? (
        <ResourcesPage
          onLaunchPortal={handleLaunchPortal}
          onLaunchReadyHub={handleLaunchReadyHub}
          onLaunchClaimAssist={handleLaunchClaimAssist}
          onLaunchCRM={handleLaunchCRM}
        />
      ) : (
        <>
          {/* 2. Main Hero Presentation Section */}
          <Hero
            onRequestDemo={(p) => handleOpenDemoForm(p)}
            onExploreSuite={() => handleNavigateToSection('product-suite')}
            onLaunchPortal={handleLaunchPortal}
          />

          {/* 3. The Interactive Product Suite */}
          <ProductSuite
            onRequestDemo={(p) => handleOpenDemoForm(p)}
            onLaunchPortal={handleLaunchPortal}
            onLaunchReadyHub={handleLaunchReadyHub}
            onLaunchClaimAssist={handleLaunchClaimAssist}
            onLaunchCRM={handleLaunchCRM}
          />
        </>
      )}

      {/* 5. Footer and Certifications */}
      <Footer
        onNavigateToSection={handleNavigateToSection}
        onRequestDemo={() => handleOpenDemoForm()}
        onLaunchPortal={handleLaunchPortal}
        onOpenPartners={() => handleOpenPage('partners')}
        onOpenResources={() => handleOpenPage('resources')}
      />

      {/* 6. Multi-step Demo Inquiry Modal Wizard */}
      <DemoRequestForm
        isOpen={demoFormOpen}
        onClose={() => setDemoFormOpen(false)}
        preselectedProductId={preselectedProduct}
        preselectedAudienceId={preselectedAudience}
      />

    </div>
  );
}
