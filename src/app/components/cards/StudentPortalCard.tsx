import { Link } from 'react-router';
import { motion } from 'motion/react';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface StudentPortalCardProps {
  icon: LucideIcon;
  label: string;
  href: string;
}

export function StudentPortalCard({ icon: Icon, label, href }: StudentPortalCardProps) {
  return (
    <Link to={href}>
      <motion.div
        whileHover={{ y: -4, borderColor: '#C8972B' }}
        transition={{ duration: 0.2 }}
        className="relative rounded-sm p-6 border-2 border-white/20 cursor-pointer group h-full flex flex-col items-center justify-center text-center min-h-[160px] bg-white/5 backdrop-blur-sm geometric-block"
        style={{
          boxShadow: '6px 6px 0 rgba(200, 151, 43, 0.1)'
        }}
      >
        {/* Icon */}
        <div className="w-14 h-14 rounded-sm bg-white/10 flex items-center justify-center mb-4 group-hover:bg-[#C8972B]/20 transition-colors">
          <Icon className="w-7 h-7 text-white" />
        </div>

        {/* Label */}
        <h3 className="font-semibold text-white mb-2 uppercase tracking-wide text-sm">{label}</h3>

        {/* Arrow */}
        <ArrowRight className="w-5 h-5 text-[#C8972B] absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />

        {/* Vertical accent */}
        <div className="absolute top-0 left-0 w-1 h-full bg-[#C8972B] opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-[0_0_0_2px_rgba(200,151,43,0.25)]" />
      </motion.div>
    </Link>
  );
}