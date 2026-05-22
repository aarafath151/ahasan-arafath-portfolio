import { awards, activities, socialWork } from "@/data/portfolio";

export default function AwardsActivities() {
  return (
    <>
      {/* Awards */}
      <section id="awards" className="py-28 px-6 bg-ink">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-10 bg-lime-400/60" />
            <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
              Recognition
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-16">
            Awards & Certifications
          </h2>

          <div className="flex flex-col gap-4">
            {awards.map((award, i) => (
              <div
                key={i}
                className="group flex items-start gap-5 bg-card border border-white/6 rounded-2xl p-6 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-rose-400/10 border border-rose-400/20 flex items-center justify-center text-2xl flex-shrink-0">
                  {award.icon}
                </div>
                <div>
                  <h3 className="font-display text-base font-black text-white mb-1">
                    {award.title}
                  </h3>
                  <p className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-2">
                    {award.issuer}
                  </p>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities & Social Work */}
      <section id="activities" className="py-28 px-6 bg-[#10101a]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-10 bg-lime-400/60" />
            <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
              Beyond Code
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-16">
            Activities & Social Work
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Extracurricular */}
            <div className="bg-card border border-white/6 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-lg">
                  🎭
                </div>
                <h3 className="font-display font-black text-white text-lg">
                  Extracurricular
                </h3>
              </div>
              <ul className="flex flex-col gap-4">
                {activities.map((act, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                    <p className="text-white/45 text-sm leading-relaxed">{act}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social work */}
            <div className="bg-card border border-white/6 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lg">
                  🤝
                </div>
                <h3 className="font-display font-black text-white text-lg">
                  Social Work
                </h3>
              </div>
              <ul className="flex flex-col gap-4">
                {socialWork.map((sw, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 flex-shrink-0" />
                    <p className="text-white/45 text-sm leading-relaxed">{sw}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
