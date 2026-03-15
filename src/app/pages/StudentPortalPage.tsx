import { motion } from 'motion/react';
import { Calendar, FileText, BookOpen, Users, Library, HelpCircle, Bell } from 'lucide-react';
import { StudentPortalCard } from '../components/cards/StudentPortalCard';
import { NoticeItem } from '../components/cards/NoticeItem';
import { notices } from '../data/mockData';
import { StarGridPattern } from '../components/patterns/MoroccanPatterns';

interface StudentPortalPageProps {
  language: 'fr' | 'ar';
}

export function StudentPortalPage({ language }: StudentPortalPageProps) {
  const content = {
    fr: {
      title: 'Espace Étudiant',
      subtitle: 'Accédez à tous vos services et ressources académiques',
      services: 'Services Disponibles',
      notices: 'Avis & Annonces Récents',
      portalCards: [
        { icon: Calendar, label: 'Emploi du Temps', href: '#schedule' },
        { icon: FileText, label: 'Relevés de Notes', href: '#grades' },
        { icon: BookOpen, label: 'Bibliothèque Numérique', href: '#library' },
        { icon: Users, label: 'Vie Étudiante', href: '#life' },
        { icon: Library, label: 'Ressources Pédagogiques', href: '#resources' },
        { icon: HelpCircle, label: 'Support & Aide', href: '#support' },
      ],
    },
    ar: {
      title: 'فضاء الطالب',
      subtitle: 'الوصول إلى جميع خدماتك ومواردك الأكاديمية',
      services: 'الخدمات المتاحة',
      notices: 'الإشعارات والإعلانات الأخيرة',
      portalCards: [
        { icon: Calendar, label: 'الجدول الزمني', href: '#schedule' },
        { icon: FileText, label: 'كشوف النقاط', href: '#grades' },
        { icon: BookOpen, label: 'المكتبة الرقمية', href: '#library' },
        { icon: Users, label: 'الحياة الطلابية', href: '#life' },
        { icon: Library, label: 'الموارد التعليمية', href: '#resources' },
        { icon: HelpCircle, label: 'الدعم والمساعدة', href: '#support' },
      ],
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <div className="relative bg-[#1A3A5C] text-white py-16 overflow-hidden">
        <div className="absolute inset-0 text-[#C8972B]">
          <StarGridPattern opacity={0.04} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-full bg-[#C8972B]/20 flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-[#C8972B]" />
            </div>
            <h1 className="text-h1 md:text-display-l mb-4">{t.title}</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Services Section */}
      <div className="bg-[#F4F6F9] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-h2 text-[#1A1A2E] mb-8"
          >
            {t.services}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.portalCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="bg-white">
                  <StudentPortalCard icon={card.icon} label={card.label} href={card.href} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Notices Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-h2 text-[#1A1A2E] flex items-center gap-3">
              <Bell className="w-8 h-8 text-[#C8972B]" />
              {t.notices}
            </h2>
          </motion.div>

          <div className="space-y-4">
            {notices.map((notice, index) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <NoticeItem notice={notice} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
