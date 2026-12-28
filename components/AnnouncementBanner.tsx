import React from 'react';
import { ChevronRight } from 'lucide-react';
import { EARLY_ACCESS_URL } from '../lib/anim';

const AnnouncementBanner: React.FC = () => {
  return (
    <div className="fixed inset-x-0 top-0 z-[70] flex h-9 items-center justify-center gap-2 bg-[var(--banner-bg)] px-4 text-[var(--banner-ink)] transition-colors duration-500">
      <span className="truncate text-[10px] font-medium tracking-wide md:text-xs">
        Early access open for CA firms — Founders Plan closing soon.
      </span>
      <a
        href={EARLY_ACCESS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold text-[var(--banner-link)] transition-opacity hover:opacity-80 md:text-xs"
      >
        Apply now
        <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  );
};

export default AnnouncementBanner;
