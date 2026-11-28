import Link from "next/link";

// Small inline icons (no extra dependency).
const icons = {
  play: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M10 9l5 3-5 3V9z" fill="currentColor" />
    </svg>
  ),
  school: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 10l9-5 9 5-9 5-9-5z" />
      <path d="M7 12.5V17c0 1 2.2 2 5 2s5-1 5-2v-4.5" />
    </svg>
  ),
  university: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-6 10 6H2z" />
    </svg>
  ),
  trophy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8 20h8M10 17h4" />
    </svg>
  ),
};

function Arrow() {
  return (
    <span className="text-flame2 text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
      →
    </span>
  );
}

export default function QuickLinks({ schoolOpen = true, universityOpen = true }) {
  const tiles = [
    schoolOpen && { href: "/register/school", title: "School", sub: "Register your school", icon: icons.school },
    universityOpen && { href: "/register/university", title: "University", sub: "Register your club", icon: icons.university },
    { href: "/categories", title: "Compete", sub: "Browse all categories & register", icon: icons.trophy },
  ].filter(Boolean);

  return (
    <section className="mb-8" aria-label="Quick links">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-[12.5px] text-muted font-semibold tracking-wide">Quick Links</div>
        <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
      </div>

      {/* Featured: After Movie voting */}
      <Link
        href="/after-movie"
        className="group block rounded-2xl p-[1.5px] mb-3 bg-ember shadow-[0_0_24px_rgba(29,111,224,0.25)] hover:shadow-[0_0_32px_rgba(125,211,252,0.4)] transition-shadow"
      >
        <div className="relative overflow-hidden rounded-[15px] bg-surface px-4 py-4 flex items-center gap-4">
          <div
            className="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-30 blur-2xl"
            style={{ background: "radial-gradient(circle, #1D6FE0, transparent 70%)" }}
          />
          <div className="relative shrink-0 w-11 h-11 rounded-xl bg-ember text-ink flex items-center justify-center">
            {icons.play}
          </div>
          <div className="relative flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[15px]">Most Popular After Movie</span>
              <span className="text-[9.5px] font-bold tracking-widest uppercase bg-ember text-ink rounded-full px-2 py-0.5">
                Vote
              </span>
            </div>
            <div className="text-muted text-[12px] mt-0.5">Watch the entries &amp; like your favourite</div>
          </div>
          <div className="relative">
            <Arrow />
          </div>
        </div>
      </Link>

      {/* Secondary tiles */}
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t, i) => {
          const spanFull = tiles.length % 2 === 1 && i === tiles.length - 1;
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`group rounded-2xl border border-border bg-gradient-to-br from-surface to-surfaceAlt p-4 transition-all duration-200 hover:border-flame2 hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(29,111,224,0.22)] ${
                spanFull ? "col-span-2" : ""
              }`}
            >
              <div className={spanFull ? "flex items-center gap-4" : ""}>
                <div className="w-10 h-10 rounded-xl bg-flame1/15 border border-flame1/40 text-flame2 flex items-center justify-center group-hover:bg-ember group-hover:text-ink group-hover:border-transparent transition-colors shrink-0">
                  {t.icon}
                </div>
                <div className={spanFull ? "flex-1" : "mt-3"}>
                  <div className="font-bold text-[14px]">{t.title}</div>
                  <div className="text-muted text-[11.5px] mt-0.5 leading-snug">{t.sub}</div>
                </div>
                {spanFull && <Arrow />}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
