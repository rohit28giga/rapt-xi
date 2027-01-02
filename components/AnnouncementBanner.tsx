import React from 'react';

const AnnouncementBanner: React.FC = () => {
  return (
    <div className="flex h-9 items-center justify-center bg-[var(--banner-bg)] px-4 text-[var(--banner-ink)]">
      <a
        href="#feature-gst-reconciliation"
        className="mono flex items-center gap-1.5 truncate text-[10px] font-medium tracking-[0.02em] md:text-xs"
      >
        <span className="truncate">
          Built for Indian CA Firms &amp; Enterprise Tax Teams. Automate GSTR-2B reconciliation
        </span>
        <span aria-hidden="true" className="text-[var(--banner-link)]">
          &rarr;
        </span>
      </a>
    </div>
  );
};

export default AnnouncementBanner;
