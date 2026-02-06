const platforms = [
  "LinkedIn",
  "Naukri.com",
  "Indeed",
  "AngelList",
  "Instahyre",
  "Wellfound",
  "IIMJobs",
  "Glassdoor",
  "Monster India",
  "Cutshort",
];

function LogoPill({ name }: { name: string }) {
  return (
    <div className="group flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#737373] shadow-sm transition hover:border-[color:var(--ra-primary)] hover:text-[color:var(--ra-primary)] dark:border-white/10 dark:bg-black/40 dark:text-[#737373] dark:hover:text-[color:var(--ra-primary)]">
      <span className="inline-block size-2 rounded-full bg-[#bdbdbd] transition group-hover:bg-[color:var(--ra-primary)]" />
      <span>{name}</span>
    </div>
  );
}

export function LogoMarquee() {
  const items = [...platforms, ...platforms];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[color:var(--ra-bg)] to-transparent dark:from-black" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[color:var(--ra-bg)] to-transparent dark:from-black" />

      <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="ra-marquee-track ra-marquee-track--ltr flex items-center gap-6 py-2">
          {items.map((p, idx) => (
            <LogoPill key={`${p}-${idx}`} name={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
