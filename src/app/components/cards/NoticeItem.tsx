import { Link } from 'react-router';
import { Calendar, AlertCircle } from 'lucide-react';

interface Notice {
  id: string;
  title: string;
  date: string;
  program?: string;
  programColor?: string;
  urgent?: boolean;
  slug: string;
}

interface NoticeItemProps {
  notice: Notice;
}

export function NoticeItem({ notice }: NoticeItemProps) {
  return (
    <Link to={`/notices/${notice.slug}`}>
      <div
        className="relative bg-white rounded-sm p-4 border-l-4 hover:shadow-md transition-all group cursor-pointer"
        style={{
          borderLeftColor: notice.urgent ? '#DC2626' : '#C8972B',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              {notice.urgent && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 rounded-sm text-xs font-semibold uppercase tracking-wide">
                  <AlertCircle className="w-3 h-3" />
                  Urgent
                </span>
              )}
              {notice.program && (
                <span
                  className="px-2 py-0.5 rounded-sm text-xs font-medium text-white uppercase tracking-wide"
                  style={{ backgroundColor: notice.programColor }}
                >
                  {notice.program}
                </span>
              )}
            </div>

            <h4 className="font-semibold text-[#1A1A1A] group-hover:text-[#2C4A6B] transition-colors line-clamp-2">
              {notice.title}
            </h4>
          </div>

          <div className="flex items-center gap-1 text-sm text-[#6B7280] flex-shrink-0">
            <Calendar className="w-4 h-4" />
            {notice.date}
          </div>
        </div>

        {/* Bottom accent line */}
        <div 
          className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
          style={{ backgroundColor: notice.urgent ? '#DC2626' : '#C8972B' }}
        />
      </div>
    </Link>
  );
}