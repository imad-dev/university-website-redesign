import { motion } from 'motion/react';
import { Link } from 'react-router';
import { HeroSection } from '../components/sections/HeroSection';
import { StatsBar } from '../components/sections/StatsBar';
import { NewsCard } from '../components/cards/NewsCard';
import { ProgramCard } from '../components/cards/ProgramCard';
import { DepartmentCard } from '../components/cards/DepartmentCard';
import { NoticeItem } from '../components/cards/NoticeItem';
import { StudentPortalCard } from '../components/cards/StudentPortalCard';
import { newsItems, programs, departments, notices } from '../data/mockData';
import { Calendar, FileText, BookOpen, Users, Library, HelpCircle } from 'lucide-react';
import { StarGridPattern } from '../components/patterns/MoroccanPatterns';
import { useState } from 'react';

interface HomePageProps {
  language: 'fr' | 'ar';
}

export function HomePage({ language }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const content = {
    fr: {
      newsTitle: 'Actualités',
      newsSubtitle: 'Restez informé des derniers événements et annonces',
      viewAllNews: 'Toutes les actualités',
      programsTitle: 'Nos Formations',
      programsSubtitle: 'Découvrez notre offre académique diversifiée',
      filters: [
        { id: 'all', label: 'Tous' },
        { id: 'licence', label: 'Licence' },
        { id: 'master', label: 'Master' },
        { id: 'doctorat', label: 'Doctorat' },
      ],
      viewAllPrograms: 'Voir toutes les formations',
      departmentsTitle: 'Départements',
      departmentsSubtitle: 'Explorez nos domaines d\'expertise',
      noticesTitle: 'Avis & Annonces',
      noticesSubtitle: 'Informations importantes pour les étudiants',
      viewAllNotices: 'Tous les avis',
      portalTitle: 'Espace Étudiant',
      portalSubtitle: 'Accédez à tous vos services en ligne',
      portalCards: [
        { icon: Calendar, label: 'Emploi du Temps', href: '/student-portal#schedule' },
        { icon: FileText, label: 'Relevés de Notes', href: '/student-portal#grades' },
        { icon: BookOpen, label: 'Bibliothèque', href: '/student-portal#library' },
        { icon: Users, label: 'Vie Étudiante', href: '/student-portal#life' },
        { icon: Library, label: 'Ressources', href: '/student-portal#resources' },
        { icon: HelpCircle, label: 'Support', href: '/student-portal#support' },
      ],
    },
    ar: {
      newsTitle: 'الأخبار',
      newsSubtitle: 'ابق على اطلاع بآخر الأحداث والإعلانات',
      viewAllNews: 'جميع الأخبار',
      programsTitle: 'تكويناتنا',
      programsSubtitle: 'اكتشف عرضنا الأكاديمي المتنوع',
      filters: [
        { id: 'all', label: 'الكل' },
        { id: 'licence', label: 'الإجازة' },
        { id: 'master', label: 'الماستر' },
        { id: 'doctorat', label: 'الدكتوراه' },
      ],
      viewAllPrograms: 'عرض جميع التكوينات',
      departmentsTitle: 'الأقسام',
      departmentsSubtitle: 'استكشف مجالات خبرتنا',
      noticesTitle: 'الإشعارات والإعلانات',
      noticesSubtitle: 'معلومات مهمة للطلاب',
      viewAllNotices: 'جميع الإشعارات',
      portalTitle: 'فضاء الطالب',
      portalSubtitle: 'الوصول إلى جميع خدماتك عبر الإنترنت',
      portalCards: [
        { icon: Calendar, label: 'الجدول الزمني', href: '/student-portal#schedule' },
        { icon: FileText, label: 'كشوف النقاط', href: '/student-portal#grades' },
        { icon: BookOpen, label: 'المكتبة', href: '/student-portal#library' },
        { icon: Users, label: 'الحياة الطلابية', href: '/student-portal#life' },
        { icon: Library, label: 'الموارد', href: '/student-portal#resources' },
        { icon: HelpCircle, label: 'الدعم', href: '/student-portal#support' },
      ],
    },
  };

  const t = content[language];

  const filteredPrograms = activeFilter === 'all'
    ? programs.slice(0, 6)
    : programs.filter(p => p.level.toLowerCase() === activeFilter).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection language={language} />

      {/* Stats Bar */}
      <StatsBar language={language} />

      {/* News Section */}
      <section className="py-20 bg-[#F4F6F9]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-h1 text-[#1A1A2E] mb-4">{t.newsTitle}</h2>
            <p className="text-lg text-[#64748B]">{t.newsSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Featured News */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <NewsCard news={newsItems[0]} variant="featured" />
            </motion.div>

            {/* Small News Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {newsItems.slice(1, 4).map((news, index) => (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                >
                  <NewsCard news={news} variant="standard" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1A3A5C] rounded-full font-semibold hover:bg-[#1A3A5C] hover:text-white transition-all border-2 border-[#1A3A5C]"
            >
              {t.viewAllNews}
            </Link>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-h1 text-[#1A1A2E] mb-4">{t.programsTitle}</h2>
            <p className="text-lg text-[#64748B] mb-8">{t.programsSubtitle}</p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {t.filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    activeFilter === filter.id
                      ? 'bg-[#1A3A5C] text-white shadow-lg'
                      : 'bg-gray-100 text-[#64748B] hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProgramCard program={program} variant="grid" />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/formations"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8972B] text-white rounded-full font-semibold hover:bg-[#B08624] transition-all hover:shadow-lg"
            >
              {t.viewAllPrograms}
            </Link>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-[#F4F6F9]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-h1 text-[#1A1A2E] mb-4">{t.departmentsTitle}</h2>
            <p className="text-lg text-[#64748B]">{t.departmentsSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <DepartmentCard department={dept} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notices Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-h1 text-[#1A1A2E] mb-4">{t.noticesTitle}</h2>
              <p className="text-lg text-[#64748B] mb-8">{t.noticesSubtitle}</p>
              <Link
                to="/student-portal"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A3A5C] text-white rounded-full font-semibold hover:bg-[#0F2744] transition-all"
              >
                {t.viewAllNotices}
              </Link>
            </motion.div>

            <div className="space-y-4">
              {notices.map((notice, index) => (
                <motion.div
                  key={notice.id}
                  initial={{ opacity: 0, x: 20 }}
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
      </section>

      {/* Student Portal CTA Section */}
      <section className="relative py-20 bg-[#1A3A5C] text-white overflow-hidden">
        {/* Pattern Background */}
        <div className="absolute inset-0 text-[#C8972B]">
          <StarGridPattern opacity={0.04} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-h1 mb-4">{t.portalTitle}</h2>
            <p className="text-lg text-gray-300">{t.portalSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.portalCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <StudentPortalCard icon={card.icon} label={card.label} href={card.href} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
