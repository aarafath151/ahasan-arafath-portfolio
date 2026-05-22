import { bio } from "@/data/portfolio";

const contacts = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    label: "Email",
    value: bio.email,
    href: `mailto:${bio.email}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C9.61 21 3 14.39 3 6a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
    label: "Phone",
    value: bio.phone,
    href: `tel:${bio.phone.replace(/\s/g, "")}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    label: "GitHub",
    value: "aarafath151",
    href: "https://github.com/aarafath151",
    external: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
    label: "LinkedIn",
    value: "ahasan-arafath",
    href: "https://www.linkedin.com/in/ahasan-arafath-828527351/",
    external: true,
  },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="py-28 px-6 bg-ink">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-10 bg-lime-400/60" />
              <span className="text-lime-400 text-xs font-bold uppercase tracking-widest">
                Let's Connect
              </span>
              <div className="h-px w-10 bg-lime-400/60" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
              Get In Touch
            </h2>
            <p className="text-white/40 text-base leading-relaxed mb-12">
              I'm open to full-time roles, freelance projects, and meaningful
              collaborations. Feel free to reach out through any channel below.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 bg-card border border-white/6 rounded-2xl px-5 py-4 text-left card-hover"
                >
                  <div className="w-10 h-10 rounded-xl bg-lime-400/10 border border-lime-400/20 text-lime-400 flex items-center justify-center flex-shrink-0 group-hover:bg-lime-400/20 transition-colors">
                    {c.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest mb-0.5">
                      {c.label}
                    </p>
                    <p className="text-white text-sm font-semibold truncate">
                      {c.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <a
              href={`mailto:${bio.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-lime-400 text-ink font-bold uppercase tracking-wider hover:bg-lime-300 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-lime-400/25"
            >
              Send a Message
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-sm">
            © 2025{" "}
            <span className="text-white/40 font-semibold">Ahasan Arafath</span>.
            All rights reserved.
          </p>
          <p className="text-white/15 text-xs">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </footer>
    </>
  );
}