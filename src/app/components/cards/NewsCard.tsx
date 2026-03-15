import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  categoryColor: string;
  date: string;
  image: string;
  slug: string;
}

interface NewsCardProps {
  news: NewsItem;
  variant?: 'standard' | 'featured';
}

export function NewsCard({ news, variant = 'standard' }: NewsCardProps) {
  if (variant === 'featured') {
    return (
      <Link to={`/news/${news.slug}`}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="relative h-96 rounded-sm overflow-hidden group cursor-pointer geometric-block"
          style={{ boxShadow: '8px 8px 0 rgba(0, 0, 0, 0.15)' }}
        >
          {/* Image with overlay */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src={news.image}
              alt={news.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full p-8 flex flex-col justify-end text-white">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="px-3 py-1 rounded-sm text-xs font-semibold uppercase tracking-wide"
                style={{ backgroundColor: news.categoryColor }}
              >
                {news.category}
              </span>
              <span className="flex items-center gap-1 text-sm text-white/80">
                <Calendar className="w-4 h-4" />
                {news.date}
              </span>
            </div>

            <h2
              className="text-3xl font-bold mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {news.title}
            </h2>

            <p className="text-base text-white/90 mb-4 line-clamp-2">
              {news.excerpt}
            </p>

            <div className="flex items-center gap-2 text-sm font-medium">
              Lire la suite
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>

            {/* Vertical accent */}
            <div className="absolute top-0 left-0 w-2 h-32 bg-[#C8972B]" />
          </div>
        </motion.div>
      </Link>
    );
  }

  // Standard variant
  return (
    <Link to={`/news/${news.slug}`}>
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(44,74,107,0.18), 0 4px 8px rgba(44,74,107,0.12)' }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-sm overflow-hidden group cursor-pointer h-full flex flex-col border border-[#DBDBDB] geometric-block"
      >
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <ImageWithFallback
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Category Badge */}
          <div className="absolute bottom-3 left-3">
            <span
              className="px-3 py-1 rounded-sm text-xs font-semibold text-white shadow-lg uppercase tracking-wide"
              style={{ backgroundColor: news.categoryColor }}
            >
              {news.category}
            </span>
          </div>

          {/* Geometric accent corner */}
          <div 
            className="absolute top-0 right-0 w-16 h-16 opacity-80"
            style={{ 
              backgroundColor: news.categoryColor,
              clipPath: 'polygon(100% 0, 100% 100%, 0 0)'
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
            <Calendar className="w-4 h-4" />
            {news.date}
          </div>

          <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 line-clamp-2">
            {news.title}
          </h3>

          <p className="text-sm text-[#6B7280] mb-4 line-clamp-3 flex-1">
            {news.excerpt}
          </p>

          <div className="flex items-center gap-2 text-sm font-medium text-[#C8972B] pt-4 border-t border-gray-100">
            Lire la suite
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}