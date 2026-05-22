import Image from "next/image";
import { bio } from "@/data/portfolio";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 px-6"
    >
      {/* Background glows */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-lime-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-sky-400/5 blur-[100px] pointer-events-none" />

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left — text */}
          <div className="flex-1 min-w-0">
            {/* Available badge */}
            <div className="animate-fade-up inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-lime-400/8 border border-lime-400/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse2" />
              <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
                Open to opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="animate-fade-up-delay-1 font-display text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.92] tracking-tight mb-6">
              <span className="text-white block">Ahasan</span>
              <span className="block" style={{
                WebkitTextStroke: "1.5px rgba(255,255,255,0.2)",
                color: "transparent",
              }}>
                Arafath
              </span>
            </h1>

            {/* Role pill */}
            <div className="animate-fade-up-delay-2 flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-lime-400/60" />
              <span className="text-sm font-semibold text-lime-400 tracking-widest uppercase">
                Full Stack Developer
              </span>
            </div>

            {/* Bio */}
            <p className="animate-fade-up-delay-2 text-white/50 text-base leading-relaxed max-w-[520px] mb-10 font-body">
              {bio.about}
            </p>

            {/* CTAs */}
            <div className="animate-fade-up-delay-3 flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-lime-400 text-ink text-sm font-bold uppercase tracking-wider hover:bg-lime-300 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-lime-400/20"
              >
                View Projects →
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl border border-white/10 text-white/70 text-sm font-semibold uppercase tracking-wider hover:border-lime-400/40 hover:text-lime-400 transition-all duration-200 hover:-translate-y-0.5"
              >
                Get In Touch
              </a>
            </div>

            {/* Social icons */}
           <div className="animate-fade-up-delay-4 flex items-center gap-3">
              {[
                { href: "https://github.com/aarafath151", icon: <GithubIcon />, label: "GitHub" },
                { href: "https://www.linkedin.com/in/ahasan-arafath-828527351/", icon: <LinkedInIcon />, label: "LinkedIn" },
                { href: `mailto:${bio.email}`, icon: <EmailIcon />, label: "Email" },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  title={label}
                  className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 border border-white/8 text-white/40 hover:text-lime-400 hover:border-lime-400/30 hover:bg-lime-400/5 transition-all duration-200 hover:-translate-y-1"
                >
                  {icon}
                </a>
              ))}
              <span className="ml-3 text-white/20 text-xs font-mono">
                {bio.location}
              </span>
            </div>
          </div>

          {/* Right — photo */}
          <div className="flex-shrink-0 animate-fade-up relative">
            {/* Rotating border ring */}
            <div className="absolute -inset-3 rounded-3xl border border-dashed border-lime-400/15 animate-spin-slow" />

            {/* Accent corner dots */}
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-lime-400" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-sky-400" />

            <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-2 border-white/8 shadow-2xl shadow-black/60">
              <Image
                src="/ahasan.jpg"
                alt="Ahasan Arafath"
                fill
                className="object-cover object-top"
                priority
              />
              {/* subtle colour overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-5 bg-card border border-white/8 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-sm animate-float">
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-0.5">
                Tech Stack
              </p>
              <p className="text-white text-sm font-bold font-display">
                React · Next.js · Node
              </p>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="mt-20 hidden md:flex items-center gap-3 text-white/20">
          <div className="flex flex-col gap-1">
            <div className="w-0.5 h-4 bg-white/20 rounded-full mx-auto" />
            <div className="w-0.5 h-2 bg-white/10 rounded-full mx-auto" />
          </div>
          <span className="text-xs uppercase tracking-widest">Scroll</span>
        </div>
      </div>
    </section>
  );
}
