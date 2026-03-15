import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  language: 'fr' | 'ar';
}

export function NotFoundPage({ language }: NotFoundPageProps) {
  const content = {
    fr: {
      error: '404',
      title: 'Page Introuvable',
      description: 'Désolé, la page que vous recherchez n\'existe pas ou a été déplacée.',
      backHome: 'Retour à l\'accueil',
      backPrevious: 'Page précédente',
    },
    ar: {
      error: '404',
      title: 'الصفحة غير موجودة',
      description: 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
      backHome: 'العودة إلى الصفحة الرئيسية',
      backPrevious: 'الصفحة السابقة',
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#F4F6F9] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center px-6"
      >
        <div
          className="text-[180px] font-bold text-[#1A3A5C] opacity-10 leading-none mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.error}
        </div>
        
        <h1 className="text-h1 text-[#1A1A2E] mb-4">{t.title}</h1>
        <p className="text-lg text-[#64748B] mb-8 max-w-md mx-auto">{t.description}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A3A5C] text-white rounded-full font-semibold hover:bg-[#0F2744] transition-all"
          >
            <Home className="w-5 h-5" />
            {t.backHome}
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1A3A5C] border-2 border-[#1A3A5C] rounded-full font-semibold hover:bg-[#1A3A5C] hover:text-white transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.backPrevious}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
