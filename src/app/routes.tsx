import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { HomePage } from './pages/HomePage';
import { FormationsPage } from './pages/FormationsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { StudentPortalPage } from './pages/StudentPortalPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function createRouter(language: 'fr' | 'ar', onLanguageChange: (lang: 'fr' | 'ar') => void) {
  return createBrowserRouter([
    {
      path: '/',
      element: <Root language={language} onLanguageChange={onLanguageChange} />,
      children: [
        {
          index: true,
          element: <HomePage language={language} />,
        },
        {
          path: 'formations',
          element: <FormationsPage language={language} />,
        },
        {
          path: 'formations/:slug',
          element: <ProgramDetailPage language={language} />,
        },
        {
          path: 'student-portal',
          element: <StudentPortalPage language={language} />,
        },
        {
          path: 'about',
          element: <AboutPage language={language} />,
        },
        {
          path: 'contact',
          element: <ContactPage language={language} />,
        },
        {
          path: '*',
          element: <NotFoundPage language={language} />,
        },
      ],
    },
  ]);
}