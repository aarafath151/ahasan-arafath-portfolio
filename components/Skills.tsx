import { skills } from "@/data/portfolio";

const colorMap = {
  lime: "text-lime-400 bg-lime-400/10 border-lime-400/20",
  sky: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  rose: "text-rose-400 bg-rose-400/10 border-rose-400/20",
};

const tagColorMap = {
  lime: "bg-lime-400/8 border-lime-400/15 text-lime-300",
  sky: "bg-sky-400/8 border-sky-400/15 text-sky-300",
  rose: "bg-rose-400/8 border-rose-400/15 text-rose-300",
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-[#10101a]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-10 bg-lime-400/60" />
          <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
            Expertise
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-16">
          Technical Stack
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill) => {
            const color = skill.color as keyof typeof colorMap;
            return (
              <div
                key={skill.title}
                className="group bg-card border border-white/6 rounded-2xl p-6 card-hover"
              >
                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border ${colorMap[color]}`}
                  >
                    {skill.icon}
                  </div>
                  <h3 className="text-white/60 text-xs font-bold uppercase tracking-widest">
                    {skill.title}
                  </h3>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${tagColorMap[color]}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
