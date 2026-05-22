import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 bg-[#10101a]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-10 bg-lime-400/60" />
          <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
            Background
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-16">
          Education
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-lime-400/60 via-sky-400/30 to-transparent" />

          <div className="flex flex-col gap-10 pl-10">
            {education.map((edu, i) => (
              <div key={i} className="relative group">
                {/* Dot */}
                <div
                  className={`absolute -left-[2.65rem] top-1.5 w-3 h-3 rounded-full border-2 ${
                    edu.current
                      ? "bg-lime-400 border-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.6)]"
                      : "bg-card border-white/20 group-hover:border-lime-400/50 transition-colors"
                  }`}
                />

                <div className="bg-card border border-white/6 rounded-2xl p-6 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-display text-lg font-black text-white leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-white/45 text-sm mt-1">{edu.institution}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-lime-400 text-xs font-bold uppercase tracking-widest block mb-1">
                        {edu.period}
                      </span>
                      <span className="inline-block bg-lime-400/10 border border-lime-400/20 text-lime-300 text-xs font-bold px-3 py-1 rounded-full">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                  {edu.current && (
                    <div className="flex items-center gap-2 mt-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
                      <span className="text-lime-400/70 text-xs font-semibold uppercase tracking-widest">
                        Currently enrolled
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
