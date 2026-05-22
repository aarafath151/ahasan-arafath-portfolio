import { projects } from "@/data/portfolio";

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-28 px-6 bg-ink">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-10 bg-lime-400/60" />
          <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
            Work
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-16">
          Prominent Projects
        </h2>

        {/* Featured — large cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((p) => (
            <div
              key={p.number}
              className="group relative bg-card border border-white/6 rounded-2xl p-7 card-hover overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-lime-400 to-sky-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex items-start justify-between mb-5">
                <span className="text-white/20 font-mono text-xs tracking-widest">
                  {p.number}
                </span>
                <span className="text-xs font-semibold text-white/30 uppercase tracking-wider border border-white/8 px-2.5 py-1 rounded-full">
                  {p.subtitle}
                </span>
              </div>

              <h3 className="font-display text-xl font-black text-white mb-3 leading-snug">
                {p.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed mb-6">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-semibold text-lime-300/70 bg-lime-400/6 border border-lime-400/12 px-2.5 py-1 rounded-lg"
                  >
                    {t}
                  </span>
                ))}
              </div>

             
            </div>
          ))}
        </div>

        {/* Other projects — compact list */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rest.map((p) => (
            <div
              key={p.number}
              className="group bg-card border border-white/6 rounded-xl p-5 card-hover flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/20 font-mono text-xs">{p.number}</span>
                {(p.live || p.github) && (
                  <a
                    href={p.live ?? p.github ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/20 hover:text-lime-400 transition-colors"
                  >
                    <ExternalIcon />
                  </a>
                )}
              </div>
              <h3 className="font-display text-sm font-black text-white mb-1 leading-snug">
                {p.title}
              </h3>
              <p className="text-white/30 text-[11px] mb-4 flex-1 leading-relaxed">
                {p.subtitle}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {p.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-semibold text-white/30 bg-white/5 px-2 py-0.5 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
