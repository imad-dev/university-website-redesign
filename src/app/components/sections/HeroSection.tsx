import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Users, GraduationCap, Award } from 'lucide-react';
const logoImage = '/logo.png';

interface HeroSectionProps {
  language: 'fr' | 'ar';
}

export function HeroSection({ language }: HeroSectionProps) {
  const content = {
    fr: {
      line1: "L'Excellence Académique",
      line2: "au Cœur du Maroc",
      subtitle: "Depuis 2010, la Faculté Polydisciplinaire de Taroudant façonne l'avenir de milliers d'étudiants à travers des programmes d'enseignement supérieur de qualité.",
      cta1: "Explorer nos Formations",
      cta2: "Espace Étudiant",
      stats: [
        { value: "+5000", label: "Étudiants", icon: Users },
        { value: "30+", label: "Formations", icon: GraduationCap },
        { value: "2010", label: "Fondée", icon: Award },
      ],
    },
    ar: {
      line1: "التميز الأكاديمي",
      line2: "في قلب المغرب",
      subtitle: "منذ عام 2010، تشكل كلية متعددة التخصصات بتارودانت مستقبل آلاف الطلاب من خلال برامج التعليم العالي عالية الجودة.",
      cta1: "استكشف تكويناتنا",
      cta2: "فضاء الطالب",
      stats: [
        { value: "+5000", label: "طالب", icon: Users },
        { value: "30+", label: "تكوين", icon: GraduationCap },
        { value: "2010", label: "تأسست", icon: Award },
      ],
    },
  };

  const t = content[language];

  return (
    <div className="relative bg-gradient-to-br from-[#2C4A6B] via-[#1A2532] to-[#2C2C2C] text-white overflow-hidden">
      {/* Geometric Architecture Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <svg width="100%" height="100%" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
            {/* Geometric blocks inspired by Taroudant architecture */}
            <rect x="100" y="50" width="200" height="150" fill="currentColor" opacity="0.3" />
            <rect x="350" y="120" width="180" height="200" fill="currentColor" opacity="0.2" />
            <rect x="550" y="80" width="220" height="180" fill="currentColor" opacity="0.25" />
            <rect x="150" y="250" width="150" height="220" fill="currentColor" opacity="0.15" />
            <rect x="400" y="350" width="250" height="160" fill="currentColor" opacity="0.2" />
            <rect x="100" y="500" width="180" height="200" fill="currentColor" opacity="0.25" />
            <rect x="350" y="550" width="200" height="150" fill="currentColor" opacity="0.18" />
            
            {/* Vertical lines for modern architectural feel */}
            <line x1="280" y1="0" x2="280" y2="800" stroke="currentColor" strokeWidth="2" opacity="0.15" />
            <line x1="520" y1="0" x2="520" y2="800" stroke="currentColor" strokeWidth="2" opacity="0.15" />
          </svg>
        </div>
      </div>

      {/* Light gradient overlay - simulating sunlight */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-[#D4A574]/10 to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32 min-h-screen flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* University Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <img 
                src={logoImage} 
                alt="Université Ibn Zohr" 
                className="h-24 w-auto mb-6"
              />
            </motion.div>

            {/* Title Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <h1 className="text-display-xl leading-none mb-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="relative inline-block"
                >
                  {t.line1}
                  {/* Geometric accent line */}
                  <div className="absolute -left-4 top-0 w-1 h-full bg-[#C8972B]" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[#D4A574]"
                >
                  {t.line2}
                </motion.div>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-gray-300 max-w-xl mb-10 leading-relaxed"
            >
              {t.subtitle}
            </motion.p>

            {/* CTA Buttons - More geometric */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/formations"
                className="relative px-8 py-4 bg-[#C8972B] text-white rounded-sm font-semibold hover:bg-[#B08624] transition-all shadow-architecture hover:shadow-hover text-center overflow-hidden group"
              >
                <span className="relative z-10">{t.cta1}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </Link>
              <Link
                to="/student-portal"
                className="px-8 py-4 border-2 border-white text-white rounded-sm font-semibold hover:bg-white hover:text-[#2C4A6B] transition-all text-center"
              >
                {t.cta2}
              </Link>
            </motion.div>
          </div>

          {/* Right Side - Geometric Stats Blocks */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:grid grid-cols-2 gap-6"
          >
            {t.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + index * 0.15, duration: 0.6 }}
                className={`relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm geometric-block ${
                  index === 2 ? 'col-span-2' : ''
                }`}
                style={{
                  boxShadow: '12px 12px 0 rgba(212, 165, 116, 0.1)'
                }}
              >
                {/* Icon */}
                <div className="mb-4 w-12 h-12 rounded-sm bg-[#C8972B]/20 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-[#C8972B]" />
                </div>
                
                {/* Value */}
                <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </div>

                {/* Geometric accent */}
                <div className="absolute bottom-0 left-0 w-1/3 h-1 bg-[#C8972B]" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:hidden flex flex-wrap gap-4 mt-12"
        >
          {t.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + index * 0.1, duration: 0.6 }}
              className="flex-1 min-w-[140px] bg-white/5 backdrop-blur-sm px-6 py-4 rounded-sm border border-white/10 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-sm bg-[#C8972B]/20 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-[#C8972B]" />
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Geometric Divider - Angular instead of wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 md:h-24">
        <svg width="100%" height="100%" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M0 120L0 0L480 30L960 10L1440 40L1440 120Z" 
            fill="#F0F0F0"
          />
        </svg>
      </div>
    </div>
  );
}