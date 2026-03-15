import { Link } from 'react-router';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
const logoImage = '/logo.png';

interface FooterProps {
  language: 'fr' | 'ar';
}

export function Footer({ language }: FooterProps) {
  const content = {
    fr: {
      about: 'À Propos',
      aboutLinks: [
        { label: 'Notre Histoire', href: '/about' },
        { label: 'Mission & Valeurs', href: '/about#mission' },
        { label: 'Administration', href: '/about#admin' },
        { label: 'Accréditations', href: '/about#accreditation' },
      ],
      formations: 'Formations',
      formationLinks: [
        { label: 'Licences', href: '/formations?level=licence' },
        { label: 'Masters', href: '/formations?level=master' },
        { label: 'Doctorat', href: '/formations?level=doctorat' },
        { label: 'Formation Continue', href: '/formations?type=continue' },
      ],
      student: 'Espace Étudiant',
      studentLinks: [
        { label: 'Emploi du Temps', href: '/student-portal' },
        { label: 'Bibliothèque', href: '/student-portal#library' },
        { label: 'Services', href: '/student-portal#services' },
        { label: 'FAQ', href: '/student-portal#faq' },
      ],
      contact: 'Contact',
      address: 'BP 271, Hay Al Amal, Taroudant',
      copyright: '© 2025 Faculté Polydisciplinaire de Taroudant. Tous droits réservés.',
      university: 'Université Ibn Zohr, Maroc',
    },
    ar: {
      about: 'عن الكلية',
      aboutLinks: [
        { label: 'تاريخنا', href: '/about' },
        { label: 'المهمة والقيم', href: '/about#mission' },
        { label: 'الإدارة', href: '/about#admin' },
        { label: 'الاعتمادات', href: '/about#accreditation' },
      ],
      formations: 'التكوينات',
      formationLinks: [
        { label: 'الإجازة', href: '/formations?level=licence' },
        { label: 'الماستر', href: '/formations?level=master' },
        { label: 'الدكتوراه', href: '/formations?level=doctorat' },
        { label: 'التكوين المستمر', href: '/formations?type=continue' },
      ],
      student: 'فضاء الطالب',
      studentLinks: [
        { label: 'الجدول الزمني', href: '/student-portal' },
        { label: 'المكتبة', href: '/student-portal#library' },
        { label: 'الخدمات', href: '/student-portal#services' },
        { label: 'الأسئلة الشائعة', href: '/student-portal#faq' },
      ],
      contact: 'اتصل بنا',
      address: 'ص.ب 271، حي الأمل، تارودانت',
      copyright: '© 2025 كلية متعددة التخصصات بتارودانت. جميع الحقوق محفوظة.',
      university: 'جامعة ابن زهر، المغرب',
    },
  };

  const t = content[language];

  return (
    <footer className="bg-gradient-to-br from-[#1A2532] via-[#2C2C2C] to-[#2C4A6B] text-white relative overflow-hidden">
      {/* Geometric background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="40" height="40" fill="currentColor" />
              <rect x="50" y="50" width="40" height="40" fill="currentColor" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footer-pattern)" />
        </svg>
      </div>

      {/* Gold Accent Line */}
      <div className="h-1 bg-gradient-to-r from-[#C8972B] via-[#D4A574] to-[#C8972B]" />

      {/* Main Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Logo & Info */}
          <div>
            <div className="mb-6">
              <img 
                src={logoImage} 
                alt="Université Ibn Zohr" 
                className="h-16 w-auto mb-4"
              />
              <div>
                <div className="font-bold text-lg mb-1">
                  {language === 'fr' ? 'Faculté Polydisciplinaire' : 'كلية متعددة التخصصات'}
                </div>
                <div className="text-sm text-gray-400">{t.university}</div>
              </div>
            </div>
            
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#C8972B]" />
                <span>{t.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-[#C8972B]" />
                <span>+212 528 85 14 93</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-[#C8972B]" />
                <span>contact@fpt.ac.ma</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Facebook, href: '#' },
                { Icon: Twitter, href: '#' },
                { Icon: Linkedin, href: '#' },
                { Icon: Instagram, href: '#' },
              ].map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className="w-10 h-10 rounded-sm border border-gray-700 flex items-center justify-center hover:border-[#C8972B] hover:text-[#C8972B] hover:bg-[#C8972B]/10 transition-all group"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: About */}
          <div>
            <h4 className="font-semibold text-white mb-4 pb-2 border-b-2 border-[#C8972B] inline-block">{t.about}</h4>
            <ul className="space-y-2 mt-4">
              {t.aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-[#C8972B] transition-colors relative inline-block group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#C8972B] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Formations */}
          <div>
            <h4 className="font-semibold text-white mb-4 pb-2 border-b-2 border-[#C8972B] inline-block">{t.formations}</h4>
            <ul className="space-y-2 mt-4">
              {t.formationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-[#C8972B] transition-colors relative inline-block group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#C8972B] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Student */}
          <div>
            <h4 className="font-semibold text-white mb-4 pb-2 border-b-2 border-[#C8972B] inline-block">{t.student}</h4>
            <ul className="space-y-2 mt-4">
              {t.studentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-[#C8972B] transition-colors relative inline-block group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#C8972B] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800/50 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">{t.copyright}</p>
          <div className="text-xs text-gray-500">
            {language === 'fr' ? 'Architecture inspirée de Taroudant' : 'مستوحى من العمارة في تارودانت'}
          </div>
        </div>
      </div>
    </footer>
  );
}