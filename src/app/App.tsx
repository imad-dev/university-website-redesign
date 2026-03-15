import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { createRouter } from './routes';

// Language context for the app
export const LanguageContext = {
  language: 'fr' as 'fr' | 'ar',
  setLanguage: (lang: 'fr' | 'ar') => {},
};

export default function App() {
  const [language, setLanguage] = useState<'fr' | 'ar'>('fr');
  const [router, setRouter] = useState(createRouter(language, setLanguage));

  // Update router when language changes
  useEffect(() => {
    setRouter(createRouter(language, setLanguage));
  }, [language]);

  // Update language context
  LanguageContext.language = language;
  LanguageContext.setLanguage = setLanguage;

  return (
    <div className={language === 'ar' ? 'font-arabic' : ''}>
      <RouterProvider router={router} />
    </div>
  );
}