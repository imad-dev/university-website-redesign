import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const logoImage = '/logo.png';

interface NavProps {
  language: 'fr' | 'ar';
  onLanguageChange: (lang: 'fr' | 'ar') => void;
}

export function Navigation({ language, onLanguageChange }: NavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowMegaMenu(false);
  }, [location]);

  const navLinks = {
    fr: [
      { label: 'Accueil', href: '/' },
      { label: 'Formations', href: '/formations', hasMega: true },
      { label: 'À Propos', href: '/about' },
      { label: 'Espace Étudiant', href: '/student-portal' },
      { label: 'Contact', href: '/contact' },
    ],
    ar: [
      { label: 'الرئيسية', href: '/' },
      { label: 'التكوينات', href: '/formations', hasMega: true },
      { label: 'عن الكلية', href: '/about' },
      { label: 'فضاء الطالب', href: '/student-portal' },
      { label: 'اتصل بنا', href: '/contact' },
    ],
  };

  const departments = {
    fr: [
      { name: 'Physique-Chimie', color: '#2563EB', slug: 'pc' },
      { name: 'Math & Informatique', color: '#7C3AED', slug: 'mi' },
      { name: 'Sciences Humaines', color: '#DC2626', slug: 'shs' },
      { name: 'Sciences Économiques', color: '#059669', slug: 'seg' },
      { name: 'Sciences & Techniques', color: '#D97706', slug: 'st' },
    ],
    ar: [
      { name: 'الفيزياء والكيمياء', color: '#2563EB', slug: 'pc' },
      { name: 'الرياضيات والمعلوميات', color: '#7C3AED', slug: 'mi' },
      { name: 'العلوم الإنسانية', color: '#DC2626', slug: 'shs' },
      { name: 'العلوم الاقتصادية', color: '#059669', slug: 'seg' },
      { name: 'العلوم والتقنيات', color: '#D97706', slug: 'st' },
    ],
  };

  const links = navLinks[language];
  const depts = departments[language];

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-nav shadow-md' : 'bg-white/90 backdrop-blur-md'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: isScrolled ? '64px' : '88px' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logoImage} 
              alt="Université Ibn Zohr - Faculté Polydisciplinaire de Taroudant" 
              className="transition-all duration-300" 
              style={{ height: isScrolled ? '48px' : '64px', width: 'auto' }}
            />
            <div className="hidden md:block">
              <div className="font-bold text-[#2C4A6B] transition-all duration-300" style={{ fontSize: isScrolled ? '17px' : '19px' }}>
                {language === 'fr' ? 'FPT' : 'كلية تارودانت'}
              </div>
              <div className="text-xs text-[#6B7280] transition-all duration-300" style={{ fontSize: isScrolled ? '10px' : '11px' }}>
                {language === 'fr' ? 'Université Ibn Zohr - Agadir' : 'جامعة ابن زهر - أكادير'}
              </div>
            </div>
          </Link>

          {/* Center Nav Links - Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.hasMega && setShowMegaMenu(true)}
                onMouseLeave={() => link.hasMega && setShowMegaMenu(false)}
              >
                <Link
                  to={link.href}
                  className="relative text-sm font-medium text-[#1A1A1A] hover:text-[#2C4A6B] transition-colors group py-2"
                >
                  <span className="flex items-center gap-1">
                    {link.label}
                    {link.hasMega && <ChevronDown className="w-4 h-4" />}
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C8972B] group-hover:w-full transition-all duration-350"></span>
                </Link>

                {/* Mega Menu */}
                <AnimatePresence>
                  {link.hasMega && showMegaMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[500px]"
                    >
                      <div className="bg-white rounded-md shadow-xl border border-[#DBDBDB] p-6 geometric-block">
                        <div className="text-xs uppercase tracking-wide text-[#6B7280] mb-4 font-semibold">
                          {language === 'fr' ? 'Départements' : 'الأقسام'}
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {depts.map((dept) => (
                            <Link
                              key={dept.slug}
                              to={`/formations?dept=${dept.slug}`}
                              className="flex items-center gap-3 p-3 rounded-sm hover:bg-gray-50 transition-colors group"
                            >
                              <div
                                className="w-1 h-8 rounded-sm"
                                style={{ backgroundColor: dept.color }}
                              />
                              <span className="text-sm font-medium text-[#1A1A1A] group-hover:text-[#2C4A6B]">
                                {dept.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right: Language Toggle + CTA */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <div className="bg-[#E3E8ED] rounded-sm p-1 flex items-center gap-1">
              <button
                onClick={() => onLanguageChange('fr')}
                className={`px-3 py-1 rounded-sm text-sm font-medium transition-all ${
                  language === 'fr'
                    ? 'bg-white text-[#2C4A6B] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => onLanguageChange('ar')}
                className={`px-3 py-1 rounded-sm text-sm font-medium transition-all ${
                  language === 'ar'
                    ? 'bg-white text-[#2C4A6B] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                }`}
              >
                AR
              </button>
            </div>

            {/* CTA Button */}
            <Link
              to="/student-portal"
              className="hidden md:inline-flex items-center px-5 py-2 bg-[#C8972B] text-white rounded-sm text-sm font-medium hover:bg-[#B08624] transition-all hover:shadow-lg"
            >
              {language === 'fr' ? 'Espace Étudiant' : 'فضاء الطالب'}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#2C4A6B]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-[#0F1923]">
              <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
                {links.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.href}
                      className="text-3xl font-bold text-white hover:text-[#C8972B] transition-colors"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}