import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface AboutPageProps {
  language: 'fr' | 'ar';
}

export function AboutPage({ language }: AboutPageProps) {
  const content = {
    fr: {
      title: 'À Propos de la FPT',
      subtitle: 'L\'Excellence Académique au Service du Développement Régional',
      deanTitle: 'Message du Doyen',
      deanName: 'Pr. Ahmed El Mansouri',
      deanPosition: 'Doyen de la Faculté Polydisciplinaire de Taroudant',
      deanQuote: '"Notre mission est de former une nouvelle génération de leaders et d\'innovateurs qui contribueront au développement socio-économique de notre région et de notre pays."',
      deanMessage: `Bienvenue à la Faculté Polydisciplinaire de Taroudant. Depuis notre création en 2010, nous nous sommes engagés à offrir une éducation de qualité supérieure qui répond aux besoins du marché du travail marocain et international.

Notre faculté se distingue par son approche multidisciplinaire, ses enseignants qualifiés, et ses partenariats avec les secteurs public et privé. Nous offrons un environnement d'apprentissage stimulant où nos étudiants peuvent développer leurs compétences académiques, professionnelles et personnelles.

En tant que membre de l'Université Ibn Zohr, nous maintenons les plus hauts standards d'excellence académique tout en restant profondément ancrés dans notre communauté locale. Notre objectif est de préparer nos diplômés à devenir des citoyens responsables et des professionnels compétents.

Je vous invite à explorer nos programmes et à rejoindre notre communauté académique dynamique.`,
      history: 'Notre Histoire',
      historyText: `Fondée en 2010, la Faculté Polydisciplinaire de Taroudant est née de la volonté de l'Université Ibn Zohr de démocratiser l'accès à l'enseignement supérieur dans la région du Souss-Massa. Située dans la ville historique de Taroudant, notre faculté s'est rapidement imposée comme un pôle d'excellence académique.

Au fil des années, nous avons développé notre offre de formation pour couvrir cinq départements majeurs, accueillant aujourd'hui plus de 5000 étudiants. Notre croissance constante témoigne de notre engagement envers la qualité et l'innovation pédagogique.`,
      mission: 'Mission & Valeurs',
      missionItems: [
        'Excellence Académique - Maintenir les plus hauts standards d\'enseignement et de recherche',
        'Innovation Pédagogique - Adopter des méthodes d\'enseignement modernes et efficaces',
        'Engagement Social - Contribuer au développement socio-économique de la région',
        'Ouverture Internationale - Développer des partenariats académiques mondiaux',
      ],
    },
    ar: {
      title: 'عن الكلية',
      subtitle: 'التميز الأكاديمي في خدمة التنمية الإقليمية',
      deanTitle: 'كلمة العميد',
      deanName: 'أ.د. أحمد المنصوري',
      deanPosition: 'عميد كلية متعددة التخصصات بتارودانت',
      deanQuote: '"مهمتنا هي تكوين جيل جديد من القادة والمبتكرين الذين سيساهمون في التنمية الاجتماعية والاقتصادية لمنطقتنا وبلدنا."',
      deanMessage: `مرحباً بكم في كلية متعددة التخصصات بتارودانت. منذ إنشائنا في عام 2010، التزمنا بتقديم تعليم عالي الجودة يلبي احتياجات سوق العمل المغربي والدولي.

تتميز كليتنا بنهجها متعدد التخصصات، ومعلميها المؤهلين، وشراكاتها مع القطاعين العام والخاص. نحن نقدم بيئة تعليمية محفزة حيث يمكن لطلابنا تطوير مهاراتهم الأكاديمية والمهنية والشخصية.

كعضو في جامعة ابن زهر، نحافظ على أعلى معايير التميز الأكاديمي بينما نبقى متجذرين بعمق في مجتمعنا المحلي. هدفنا هو إعداد خريجينا ليصبحوا مواطنين مسؤولين ومهنيين أكفاء.

أدعوكم لاستكشاف برامجنا والانضمام إلى مجتمعنا الأكاديمي الديناميكي.`,
      history: 'تاريخنا',
      historyText: `تأسست كلية متعددة التخصصات بتارودانت في عام 2010 من إرادة جامعة ابن زهر لتعميم الوصول إلى التعليم العالي في منطقة سوس ماسة. تقع كليتنا في مدينة تارودانت التاريخية، وقد فرضت نفسها بسرعة كقطب للتميز الأكاديمي.

على مر السنين، قمنا بتطوير عرض التكوين لدينا لتغطية خمسة أقسام رئيسية، ونستقبل اليوم أكثر من 5000 طالب. يشهد نمونا المستمر على التزامنا بالجودة والابتكار التربوي.`,
      mission: 'المهمة والقيم',
      missionItems: [
        'التميز الأكاديمي - الحفاظ على أعلى معايير التدريس والبحث',
        'الابتكار التربوي - اعتماد أساليب تدريس حديثة وفعالة',
        'الالتزام الاجتماعي - المساهمة في التنمية الاجتماعية والاقتصادية للمنطقة',
        'الانفتاح الدولي - تطوير شراكات أكاديمية عالمية',
      ],
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#F4F6F9]">
      {/* Header */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-h1 md:text-display-l text-[#1A1A2E] mb-4">{t.title}</h1>
            <p className="text-lg text-[#64748B] max-w-2xl mx-auto">{t.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Dean's Message */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-h2 text-[#1A1A2E] mb-12 text-center"
          >
            {t.deanTitle}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Dean Photo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#1A3A5C] to-[#2A4A6C] mx-auto mb-6 flex items-center justify-center text-white text-6xl font-bold">
                  AE
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">{t.deanName}</h3>
                <p className="text-sm text-[#64748B]">{t.deanPosition}</p>
              </div>
            </motion.div>

            {/* Message Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              {/* Quote */}
              <div className="bg-[#1A3A5C] text-white rounded-2xl p-8 mb-8 relative">
                <Quote className="absolute top-6 right-6 w-12 h-12 text-[#C8972B] opacity-20" />
                <p
                  className="text-2xl italic relative z-10"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {t.deanQuote}
                </p>
              </div>

              {/* Message Body */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="prose prose-lg max-w-none">
                  {t.deanMessage.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-[#1A1A2E] mb-4 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-h2 text-[#1A1A2E] mb-6">{t.history}</h2>
            <div className="prose prose-lg max-w-none">
              {t.historyText.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-[#1A1A2E] mb-4 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-h2 text-[#1A1A2E] mb-8">{t.mission}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.missionItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-[#C8972B]"
                >
                  <p className="text-[#1A1A2E] leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
