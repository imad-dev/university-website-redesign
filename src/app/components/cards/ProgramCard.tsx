import { Link } from 'react-router';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export interface Program {
  id: string;
  title: string;
  department: string;
  departmentColor: string;
  level: 'Licence' | 'Master' | 'Doctorat';
  duration: string;
  description?: string;
  slug: string;
}

interface ProgramCardProps {
  program: Program;
  variant?: 'grid' | 'featured' | 'list';
}

export function ProgramCard({ program, variant = 'grid' }: ProgramCardProps) {
  if (variant === 'featured') {
    return (
      <Link to={`/formations/${program.slug}`}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="relative h-80 rounded-sm overflow-hidden group cursor-pointer geometric-block"
          style={{
            background: `linear-gradient(135deg, ${program.departmentColor}dd 0%, ${program.departmentColor}99 100%)`,
            boxShadow: '8px 8px 0 rgba(0, 0, 0, 0.1)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          
          <div className="relative h-full p-8 flex flex-col justify-end text-white">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-sm text-xs font-medium uppercase tracking-wide">
                {program.level}
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-sm text-xs font-medium flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {program.duration}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              {program.title}
            </h3>
            
            <p className="text-sm text-white/90 mb-4">{program.department}</p>
            
            {program.description && (
              <p className="text-sm text-white/80 line-clamp-2 mb-4">
                {program.description}
              </p>
            )}
            
            <div className="flex items-center gap-2 text-sm font-medium">
              En savoir plus
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>

            {/* Geometric accent */}
            <div className="absolute top-0 left-0 w-2 h-24 bg-[#C8972B]" />
          </div>
        </motion.div>
      </Link>
    );
  }

  if (variant === 'list') {
    return (
      <Link to={`/formations/${program.slug}`}>
        <motion.div
          whileHover={{ x: 4 }}
          className="flex items-center gap-4 p-4 bg-white rounded-sm border border-[#DBDBDB] hover:border-[#C8972B] hover:shadow-md transition-all group"
        >
          <div
            className="w-1 h-16 rounded-sm flex-shrink-0"
            style={{ backgroundColor: program.departmentColor }}
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="px-2 py-0.5 rounded-sm text-xs font-medium text-white uppercase tracking-wide"
                style={{ backgroundColor: program.departmentColor }}
              >
                {program.level}
              </span>
            </div>
            <h4 className="font-semibold text-[#1A1A1A] mb-1 truncate">
              {program.title}
            </h4>
            <p className="text-sm text-[#6B7280]">{program.department}</p>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-[#6B7280] flex-shrink-0">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {program.duration}
            </span>
            <ArrowRight className="w-5 h-5 text-[#C8972B] group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </Link>
    );
  }

  // Default: grid variant
  return (
    <Link to={`/formations/${program.slug}`}>
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(44,74,107,0.18), 0 4px 8px rgba(44,74,107,0.12)' }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-sm border border-[#DBDBDB] overflow-hidden group cursor-pointer h-full flex flex-col geometric-block"
        style={{
          borderLeft: `4px solid ${program.departmentColor}`,
        }}
      >
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <span
              className="px-3 py-1 rounded-sm text-xs font-medium text-white uppercase tracking-wide"
              style={{ backgroundColor: program.departmentColor }}
            >
              {program.level}
            </span>
            <BookOpen className="w-5 h-5 text-gray-400" />
          </div>
          
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 line-clamp-2 flex-1">
            {program.title}
          </h3>
          
          <p className="text-sm text-[#6B7280] mb-4">{program.department}</p>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-xs text-[#6B7280] flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {program.duration}
            </span>
            <ArrowRight className="w-5 h-5 text-[#C8972B] group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}