import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

interface ContactPageProps {
  language: 'fr' | 'ar';
}

export function ContactPage({ language }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const content = {
    fr: {
      title: 'Contactez-Nous',
      subtitle: 'Nous sommes là pour répondre à vos questions',
      form: {
        title: 'Envoyez-nous un message',
        name: 'Nom complet',
        email: 'Adresse email',
        subject: 'Sujet',
        message: 'Votre message',
        send: 'Envoyer le message',
      },
      info: {
        title: 'Informations de Contact',
        address: 'Adresse',
        addressValue: 'BP 271, Hay Al Amal\nTaroudant 83000, Maroc',
        phone: 'Téléphone',
        phoneValue: '+212 528 85 14 93',
        email: 'Email',
        emailValue: 'contact@fpt.ac.ma',
        hours: 'Heures d\'ouverture',
        hoursValue: 'Lun - Ven: 8h00 - 17h00\nSamedi: 8h00 - 12h00',
      },
    },
    ar: {
      title: 'اتصل بنا',
      subtitle: 'نحن هنا للإجابة على أسئلتك',
      form: {
        title: 'أرسل لنا رسالة',
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        subject: 'الموضوع',
        message: 'رسالتك',
        send: 'إرسال الرسالة',
      },
      info: {
        title: 'معلومات الاتصال',
        address: 'العنوان',
        addressValue: 'ص.ب 271، حي الأمل\nتارودانت 83000، المغرب',
        phone: 'الهاتف',
        phoneValue: '+212 528 85 14 93',
        email: 'البريد الإلكتروني',
        emailValue: 'contact@fpt.ac.ma',
        hours: 'ساعات العمل',
        hoursValue: 'الاثنين - الجمعة: 8:00 - 17:00\nالسبت: 8:00 - 12:00',
      },
    },
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert('Message envoyé avec succès! (Demo mode)');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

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
            <p className="text-lg text-[#64748B]">{t.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-h3 text-[#1A1A2E] mb-6">{t.form.title}</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                    {t.form.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent transition-all"
                    placeholder="jean.dupont@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                    {t.form.subject}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent transition-all"
                    placeholder="Demande d'information"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                    {t.form.message}
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C8972B] focus:border-transparent transition-all resize-none"
                    placeholder="Bonjour, j'aimerais obtenir des informations sur..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-[#C8972B] text-white rounded-full font-semibold hover:bg-[#B08624] transition-all hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {t.form.send}
                </button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <h2 className="text-h3 text-[#1A1A2E] mb-6">{t.info.title}</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1A3A5C]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#1A3A5C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A2E] mb-1">{t.info.address}</h3>
                      <p className="text-[#64748B] whitespace-pre-line">{t.info.addressValue}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1A3A5C]/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[#1A3A5C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A2E] mb-1">{t.info.phone}</h3>
                      <a
                        href={`tel:${t.info.phoneValue}`}
                        className="text-[#C8972B] hover:underline"
                      >
                        {t.info.phoneValue}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1A3A5C]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[#1A3A5C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A2E] mb-1">{t.info.email}</h3>
                      <a
                        href={`mailto:${t.info.emailValue}`}
                        className="text-[#C8972B] hover:underline"
                      >
                        {t.info.emailValue}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1A3A5C]/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#1A3A5C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A2E] mb-1">{t.info.hours}</h3>
                      <p className="text-[#64748B] whitespace-pre-line">{t.info.hoursValue}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm h-80"
              >
                <div className="w-full h-full bg-gradient-to-br from-[#1A3A5C] to-[#2A4A6C] flex items-center justify-center text-white">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium">Carte Interactive</p>
                    <p className="text-sm text-gray-300">Taroudant, Maroc</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
