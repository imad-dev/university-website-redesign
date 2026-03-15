import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { programs } from '../data/mockData';
import { ChevronRight, Clock, BookOpen, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { HexagonPattern } from '../components/patterns/MoroccanPatterns';

interface ProgramDetailPageProps {
  language: 'fr' | 'ar';
}

export function ProgramDetailPage({ language }: ProgramDetailPageProps) {
  const { slug } = useParams();
  const program = programs.find(p => p.slug === slug);

  const content = {
    fr: {
      notFound: 'Formation introuvable',
      backToPrograms: 'Retour aux formations',
      objectives: 'Objectifs de la Formation',
      curriculum: 'Programme Détaillé',
      careers: 'Débouchés Professionnels',
      infoCard: {
        title: 'Informations',
        level: 'Niveau',
        duration: 'Durée',
        department: 'Département',
        contact: 'Contact',
        apply: 'Postuler',
      },
      semesters: [
        'Semestre 1',
        'Semestre 2',
        'Semestre 3',
        'Semestre 4',
        'Semestre 5',
        'Semestre 6',
      ],
      careersList: [
        'Développeur Full-Stack',
        'Data Scientist',
        'Chef de Projet IT',
        'Consultant en Systèmes d\'Information',
        'Chercheur en Informatique',
      ],
    },
    ar: {
      notFound: 'التكوين غير موجود',
      backToPrograms: 'العودة إلى التكوينات',
      objectives: 'أهداف التكوين',
      curriculum: 'البرنامج التفصيلي',
      careers: 'الآفاق المهنية',
      infoCard: {
        title: 'معلومات',
        level: 'المستوى',
        duration: 'المدة',
        department: 'القسم',
        contact: 'اتصل',
        apply: 'تقديم الطلب',
      },
      semesters: [
        'الفصل 1',
        'الفصل 2',
        'الفصل 3',
        'الفصل 4',
        'الفصل 5',
        'الفصل 6',
      ],
      careersList: [
        'مطور Full-Stack',
        'عالم بيانات',
        'مدير مشروع IT',
        'مستشار أنظمة معلومات',
        'باحث في المعلوميات',
      ],
    },
  };

  const t = content[language];

  if (!program) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-[#F4F6F9] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-h1 text-[#1A1A2E] mb-4">{t.notFound}</h1>
          <Link
            to="/formations"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A3A5C] text-white rounded-full font-semibold hover:bg-[#0F2744] transition-all"
          >
            {t.backToPrograms}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#F4F6F9]">
      {/* Hero Header */}
      <div className="relative bg-[#1A3A5C] text-white py-16 overflow-hidden">
        <div className="absolute inset-0" style={{ color: program.departmentColor }}>
          <HexagonPattern opacity={0.08} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-gray-300 mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/formations" className="hover:text-white transition-colors">
              Formations
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{program.title}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className="px-4 py-1 rounded-full text-sm font-semibold text-white"
                style={{ backgroundColor: program.departmentColor }}
              >
                {program.level}
              </span>
              <span className="text-gray-300">{program.department}</span>
            </div>
            <h1 className="text-h1 md:text-display-l mb-4">{program.title}</h1>
            {program.description && (
              <p className="text-lg text-gray-300 max-w-3xl">{program.description}</p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column (70%) */}
          <div className="lg:col-span-2 space-y-10">
            {/* Objectives */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-h2 text-[#1A1A2E] mb-6 flex items-center gap-3">
                <div
                  className="w-1 h-8 rounded-full"
                  style={{ backgroundColor: program.departmentColor }}
                />
                {t.objectives}
              </h2>
              <ul className="space-y-4">
                {program.objectives?.map((objective, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="w-6 h-6 flex-shrink-0 mt-0.5"
                      style={{ color: program.departmentColor }}
                    />
                    <span className="text-[#1A1A2E]">{objective}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>

            {/* Curriculum */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-h2 text-[#1A1A2E] mb-6 flex items-center gap-3">
                <div
                  className="w-1 h-8 rounded-full"
                  style={{ backgroundColor: program.departmentColor }}
                />
                {t.curriculum}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2" style={{ borderColor: program.departmentColor }}>
                      <th className="text-left py-3 px-4 font-semibold text-[#1A1A2E]">Semestre</th>
                      <th className="text-left py-3 px-4 font-semibold text-[#1A1A2E]">Modules</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.semesters.map((semester, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-4 px-4 font-medium text-[#1A1A2E]">{semester}</td>
                        <td className="py-4 px-4 text-[#64748B]">
                          Module 1, Module 2, Module 3, Module 4
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>

            {/* Career Outcomes */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-h2 text-[#1A1A2E] mb-6 flex items-center gap-3">
                <div
                  className="w-1 h-8 rounded-full"
                  style={{ backgroundColor: program.departmentColor }}
                />
                {t.careers}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.careersList.map((career, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <span className="text-[#1A1A2E] font-medium">{career}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar - Right Column (30%) */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm sticky top-24"
            >
              <h3 className="font-bold text-[#1A1A2E] mb-6">{t.infoCard.title}</h3>

              <div className="space-y-5">
                <div>
                  <div className="text-sm text-[#64748B] mb-1">{t.infoCard.level}</div>
                  <div className="font-semibold text-[#1A1A2E]">{program.level}</div>
                </div>

                <div className="h-px bg-gray-100" />

                <div>
                  <div className="text-sm text-[#64748B] mb-1 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {t.infoCard.duration}
                  </div>
                  <div className="font-semibold text-[#1A1A2E]">{program.duration}</div>
                </div>

                <div className="h-px bg-gray-100" />

                <div>
                  <div className="text-sm text-[#64748B] mb-1 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    {t.infoCard.department}
                  </div>
                  <div className="font-semibold text-[#1A1A2E]">{program.department}</div>
                </div>

                <div className="h-px bg-gray-100" />

                <div>
                  <div className="text-sm text-[#64748B] mb-3">{t.infoCard.contact}</div>
                  <div className="space-y-2">
                    <a
                      href="mailto:formations@fpt.ac.ma"
                      className="flex items-center gap-2 text-sm text-[#1A3A5C] hover:text-[#C8972B] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      formations@fpt.ac.ma
                    </a>
                    <a
                      href="tel:+212528851493"
                      className="flex items-center gap-2 text-sm text-[#1A3A5C] hover:text-[#C8972B] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      +212 528 85 14 93
                    </a>
                  </div>
                </div>
              </div>

              <button
                className="w-full mt-6 px-6 py-3 rounded-full font-semibold text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: program.departmentColor }}
              >
                {t.infoCard.apply}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
