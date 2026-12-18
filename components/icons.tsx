// Small inline icons (no icon package needed). All are decorative: give the
// surrounding button or link its own accessible name.
type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const SearchIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
export const PlusIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const BoardIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="4" width="5" height="16" rx="1.5" />
    <rect x="10" y="4" width="5" height="11" rx="1.5" />
    <rect x="17" y="4" width="4" height="7" rx="1.5" />
  </svg>
);
export const ListIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
  </svg>
);
export const ExternalIcon = ({ className = "size-3.5" }: P) => (
  <svg {...base} className={className}>
    <path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
  </svg>
);
export const CalendarIcon = ({ className = "size-3.5" }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);
export const BellIcon = ({ className = "size-3.5" }: P) => (
  <svg {...base} className={className}>
    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 20a2 2 0 0 0 3.4 0" />
  </svg>
);
export const EditIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />
  </svg>
);
export const TrashIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3" />
  </svg>
);
export const CloseIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const LogoutIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" />
  </svg>
);
export const CheckIcon = ({ className = "size-4" }: P) => (
  <svg {...base} className={className}>
    <path d="m5 12 5 5 9-10" />
  </svg>
);
export const BriefcaseIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
  </svg>
);
export const NoteIcon = ({ className = "size-3.5" }: P) => (
  <svg {...base} className={className}>
    <path d="M5 4h14v12l-4 4H5zM15 20v-4h4M9 9h6M9 13h4" />
  </svg>
);

/** The OfferTrail mark: a path that rises to a target. */
export const Logo = ({ className = "size-8" }: P) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden>
    <rect width="32" height="32" rx="8" className="fill-brand-600" />
    <path d="M7 23c4-1 5-6 9-7s5-6 9-7" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.1 4.2" />
    <circle cx="24.5" cy="9" r="3.2" fill="none" stroke="white" strokeWidth="2" />
    <circle cx="24.5" cy="9" r="0.9" fill="white" />
  </svg>
);
