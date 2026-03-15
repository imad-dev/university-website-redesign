import { Outlet, ScrollRestoration } from 'react-router';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

interface RootProps {
  language: 'fr' | 'ar';
  onLanguageChange: (lang: 'fr' | 'ar') => void;
}

export function Root({ language, onLanguageChange }: RootProps) {
  return (
    <div className="min-h-screen flex flex-col" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Navigation
        language={language}
        onLanguageChange={onLanguageChange}
      />
      
      <main className="flex-1">
        <Outlet />
      </main>
      
      <Footer language={language} />
      
      <ScrollRestoration />
    </div>
  );
}