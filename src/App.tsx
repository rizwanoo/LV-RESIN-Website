/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ResinFlooringPage } from './pages/ResinFlooringPage';
import { PaintingPage } from './pages/PaintingPage';
import { WorkContactPage } from './pages/WorkContactPage';
import type { PageRoute } from './data/lvResinData';

const VALID_ROUTES: PageRoute[] = ['/', '/resin-flooring', '/painting', '/work-contact'];

function resolveRoute(pathname: string): PageRoute {
  if (VALID_ROUTES.includes(pathname as PageRoute)) {
    return pathname as PageRoute;
  }
  return '/';
}

const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'LV RESIN — Luis Villegas | Artistic Resin Flooring & Painting Denver',
    description:
      'Custom artistic resin flooring, metallic epoxy floors, garage floor coatings, and interior/exterior painting in Denver, Colorado. Worldwide resin floor art by Luis Villegas.',
  },
  '/resin-flooring': {
    title: 'Artistic Resin Flooring & Garage Coatings | LV RESIN Denver',
    description:
      'Explore metallic resin floor art, marble-effect epoxy surfaces, and luxury garage floor coatings by Luis Villegas in Denver, Colorado.',
  },
  '/painting': {
    title: 'Interior & Exterior Painting Denver | LV RESIN — Luis Villegas',
    description:
      'Residential and commercial interior and exterior house painting in Denver, Colorado by LV RESIN.',
  },
  '/work-contact': {
    title: 'My Work, About Luis & Project Quote | LV RESIN',
    description:
      'Meet resin floor artist Luis Villegas, browse genuine LV RESIN installations, and submit your Denver or international resin project enquiry.',
  },
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/'
  );

  const navigate = useCallback((targetRoute: PageRoute, hash?: string) => {
    const nextUrl = hash ? `${targetRoute}#${hash}` : targetRoute;
    if (window.location.pathname !== targetRoute || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(targetRoute);

    requestAnimationFrame(() => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[route];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [route]);

  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(initialHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#17191D]">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/resin-flooring' && <ResinFlooringPage onNavigate={navigate} />}
        {route === '/painting' && <PaintingPage onNavigate={navigate} />}
        {route === '/work-contact' && <WorkContactPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
