// A logo tile with the company's initials, coloured the same way every time for
// the same company — the square logo slot you see on every job portal card.
const PALETTE = [
  "bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100",
  "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-100",
  "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100",
  "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
  "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-100",
  "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-100",
  "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900 dark:text-fuchsia-100",
  "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-100",
];

function hash(s: string) {
  let h = 0;
  for (const ch of s.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

function initials(name: string) {
  const words = name.replace(/[^\p{L}\p{N} ]/gu, " ").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function CompanyLogo({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const dims = size === "sm" ? "size-8 text-[11px] rounded-lg" : size === "lg" ? "size-14 text-lg rounded-2xl" : "size-11 text-sm rounded-xl";
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 select-none items-center justify-center font-bold tracking-tight ${dims} ${PALETTE[hash(name) % PALETTE.length]}`}
    >
      {initials(name)}
    </span>
  );
}
