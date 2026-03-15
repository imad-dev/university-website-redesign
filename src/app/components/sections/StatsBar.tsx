import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { TaroudantPattern } from '../patterns/MoroccanPatterns';

interface Stat {
  value: string;
  label: string;
  countTo?: number;
}

interface StatsBarProps {
  language: 'fr' | 'ar';
}

export function StatsBar({ language }: StatsBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = {
    fr: [
      { value: '5,000+', label: 'Étudiants inscrits', countTo: 5000 },
      { value: '30+', label: 'Formations proposées', countTo: 30 },
      { value: '5', label: 'Départements', countTo: 5 },
      { value: '15+', label: "Années d'excellence", countTo: 15 },
    ],
    ar: [
      { value: '+5000', label: 'طالب مسجل', countTo: 5000 },
      { value: '+30', label: 'تكوين مقترح', countTo: 30 },
      { value: '5', label: 'أقسام', countTo: 5 },
      { value: '+15', label: 'سنة من التميز', countTo: 15 },
    ],
  };

  return (
    <div ref={ref} className="relative bg-gradient-to-r from-[#2C4A6B] via-[#1A2532] to-[#2C4A6B] text-white py-16 md:py-20 overflow-hidden">
      {/* Architectural Pattern Background */}
      <div className="absolute inset-0 text-[#D4A574]">
        <TaroudantPattern opacity={0.06} />
      </div>

      {/* Geometric accent lines */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C8972B] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#C8972B] to-transparent" />

      {/* Stats */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats[language].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center relative group"
            >
              {/* Geometric block background on hover */}
              <div className="absolute inset-0 -inset-y-4 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm" />

              {/* Separator */}
              {index > 0 && (
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gradient-to-b from-transparent via-[#C8972B] to-transparent opacity-60" />
              )}

              <div className="relative">
                <Counter value={stat.countTo || 0} isInView={isInView} suffix={stat.value.includes('+') ? '+' : ''} />
                
                <div className="text-sm uppercase tracking-wider text-gray-400 font-medium mt-2">
                  {stat.label}
                </div>

                {/* Accent line under number */}
                <div className="mt-3 mx-auto w-12 h-0.5 bg-[#C8972B]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Counter({ value, isInView, suffix = '' }: { value: number; isInView: boolean; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1500;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div className="text-display-l text-white" style={{ fontFamily: 'var(--font-display)' }}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}