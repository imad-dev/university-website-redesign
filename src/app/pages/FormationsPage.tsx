import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { ProgramCard } from '../components/cards/ProgramCard';
import { programs, departments } from '../data/mockData';
import { Filter, Search } from 'lucide-react';

interface FormationsPageProps {
  language: 'fr' | 'ar';
}

export function FormationsPage({ language }: FormationsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  
  const deptFilter = searchParams.get('dept') || 'all';
  const levelFilter = searchParams.get('level') || 'all';

  const content = {
    fr: {
      title: 'Nos Formations',
      subtitle: 'Explorez notre offre académique complète',
      search: 'Rechercher une formation...',
      filterByDept: 'Départements',
      filterByLevel: 'Niveau',
      all: 'Tous',
      noResults: 'Aucune formation trouvée',
      noResultsDesc: 'Essayez de modifier vos filtres ou votre recherche',
      levels: [
        { id: 'all', label: 'Tous les niveaux' },
        { id: 'licence', label: 'Licence' },
        { id: 'master', label: 'Master' },
        { id: 'doctorat', label: 'Doctorat' },
      ],
    },
    ar: {
      title: 'تكويناتنا',
      subtitle: 'استكشف عرضنا الأكاديمي الكامل',
      search: 'البحث عن تكوين...',
      filterByDept: 'الأقسام',
      filterByLevel: 'المستوى',
      all: 'الكل',
      noResults: 'لم يتم العثور على تكوينات',
      noResultsDesc: 'حاول تعديل الفلاتر أو البحث',
      levels: [
        { id: 'all', label: 'جميع المستويات' },
        { id: 'licence', label: 'الإجازة' },
        { id: 'master', label: 'الماستر' },
        { id: 'doctorat', label: 'الدكتوراه' },
      ],
    },
  };

  const t = content[language];

  // Filter programs
  let filteredPrograms = programs;

  if (deptFilter !== 'all') {
    filteredPrograms = filteredPrograms.filter(p => p.departmentSlug === deptFilter);
  }

  if (levelFilter !== 'all') {
    filteredPrograms = filteredPrograms.filter(p => p.level.toLowerCase() === levelFilter);
  }

  if (searchQuery) {
    filteredPrograms = filteredPrograms.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.department.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#F4F6F9]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-h1 text-[#1A1A2E] mb-4">{t.title}</h1>
          <p className="text-lg text-[#64748B]">{t.subtitle}</p>
        </motion.div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Search */}
            <div className="lg:col-span-5">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent"
                />
              </div>
            </div>

            {/* Department Filter */}
            <div className="lg:col-span-4">
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={deptFilter}
                  onChange={(e) => {
                    const params = new URLSearchParams(searchParams);
                    if (e.target.value === 'all') {
                      params.delete('dept');
                    } else {
                      params.set('dept', e.target.value);
                    }
                    setSearchParams(params);
                  }}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent appearance-none bg-white cursor-pointer"
                >
                  <option value="all">{t.all} - {t.filterByDept}</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.slug}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Level Filter */}
            <div className="lg:col-span-3">
              <select
                value={levelFilter}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams);
                  if (e.target.value === 'all') {
                    params.delete('level');
                  } else {
                    params.set('level', e.target.value);
                  }
                  setSearchParams(params);
                }}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent appearance-none bg-white cursor-pointer"
              >
                {t.levels.map((level) => (
                  <option key={level.id} value={level.id}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-[#64748B]">
          {filteredPrograms.length} formation{filteredPrograms.length !== 1 ? 's' : ''} trouvée{filteredPrograms.length !== 1 ? 's' : ''}
        </div>

        {/* Programs Grid */}
        {filteredPrograms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <ProgramCard program={program} variant="grid" />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-[#1A1A2E] mb-2">{t.noResults}</h3>
            <p className="text-[#64748B]">{t.noResultsDesc}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
