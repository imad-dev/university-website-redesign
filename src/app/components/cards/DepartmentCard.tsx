import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Atom, Binary, Users, TrendingUp, FlaskConical } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  slug: string;
  color: string;
  programCount: number;
  icon: 'atom' | 'binary' | 'users' | 'chart' | 'flask';
}

interface DepartmentCardProps {
  department: Department;
}

const iconMap = {
  atom: Atom,
  binary: Binary,
  users: Users,
  chart: TrendingUp,
  flask: FlaskConical,
};

export function DepartmentCard({ department }: DepartmentCardProps) {
  const Icon = iconMap[department.icon];

  return (
    <Link to={`/formations?dept=${department.slug}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-sm p-8 border-2 border-[#DBDBDB] hover:border-transparent transition-all cursor-pointer group overflow-hidden geometric-block"
        style={{
          '--dept-color': department.color,
          boxShadow: '6px 6px 0 rgba(0, 0, 0, 0.05)',
        } as React.CSSProperties}
      >
        {/* Hover Background Fill */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
          style={{ backgroundColor: department.color }}
        />

        {/* Vertical Accent Bar */}
        <div
          className="absolute top-0 left-0 w-1 h-full transition-all duration-300 group-hover:w-2"
          style={{ backgroundColor: department.color }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-16 h-16 rounded-sm flex items-center justify-center mb-6 transition-all duration-300"
            style={{
              backgroundColor: `${department.color}15`,
              color: department.color,
            }}
          >
            <Icon className="w-8 h-8" />
          </motion.div>

          {/* Department Name */}
          <h3
            className="text-xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#2C4A6B] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {department.name}
          </h3>

          {/* Program Count Badge */}
          <div className="flex items-center gap-2">
            <span
              className="px-3 py-1 rounded-sm text-xs font-semibold text-white uppercase tracking-wide"
              style={{ backgroundColor: department.color }}
            >
              {department.programCount}+ Formations
            </span>
          </div>
        </div>

        {/* Geometric Corner Element - Angular not rounded */}
        <div
          className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity"
          style={{ 
            backgroundColor: department.color,
            clipPath: 'polygon(100% 0, 100% 100%, 0 0)'
          }}
        />
      </motion.div>
    </Link>
  );
}