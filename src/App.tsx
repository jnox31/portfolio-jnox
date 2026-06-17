import { Toaster, toast } from "sonner";
import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "./hooks/use-scroll-reveal";
import { Menu, X, Sparkles, Mail, Wallet, Quote } from "lucide-react";

export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Toaster theme="dark" richColors position="bottom-center" />
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Offer />
        <Process />
        <Testimonials />
        <About />
      </main>

      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const links = [
    { label: "Réalisations", href: "#portfolio" },
    { label: "Offre", href: "#offre" },
    { label: "Processus", href: "#process" },
    { label: "Témoignages", href: "#temoignages" },
    { label: "À propos", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/5"
    >
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight"
          onClick={() => setOpen(false)}
        >
          Jnox
        </a>
        <button
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="p-2 rounded-md hover:bg-white/5 transition"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/5 bg-black/95">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {links.map(({ label, href }) => (
              <li
                key={href}
                className="border-b border-white/5 last:border-b-0"
              >
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-base text-neutral-200 hover:text-white transition"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="px-5 pt-16 pb-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal text-xs tracking-[0.2em] text-neutral-400 uppercase mb-6">
          Monteur vidéo expérimenté
        </p>
        <h1 className="reveal text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight">
          J'aide les créateurs de contenu à gagner{" "}
          <span className="blur-word">du temps</span> sur leurs vidéos
        </h1>
        <p className="reveal mt-6 text-neutral-300 text-base sm:text-lg leading-relaxed">
          Des montages dynamiques et professionnels pour que vous puissiez vous
          concentrer sur votre contenu.
        </p>
        <div className="reveal mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-white text-black font-medium hover:bg-neutral-200 transition"
          >
            Voir mes réalisations
          </a>
          <a
            href="#offre"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-black text-white font-medium border border-white/40 hover:border-white hover:bg-white/5 transition"
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="px-5 py-20 border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        <p className="reveal text-xs tracking-[0.2em] text-neutral-400 uppercase">
          Portfolio
        </p>
        <h2 className="reveal mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          Mes réalisations
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <ProjectPlaceholder />
          <ProjectPlaceholder />
        </div>
      </div>
    </section>
  );
}

function ProjectPlaceholder() {
  return (
    <article className="reveal rounded-2xl overflow-hidden bg-neutral-950 border border-white/10">
      <div className="aspect-[4/3] bg-neutral-900/50 flex items-center justify-center">
        <span className="text-xs tracking-[0.2em] text-neutral-600 uppercase">
          Bientôt
        </span>
      </div>
      <div className="p-5 h-[68px]" />
    </article>
  );
}


function Offer() {
  return (
    <section id="offre" className="px-5 py-20 border-t border-white/5">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal text-xs tracking-[0.2em] text-neutral-400 uppercase">
          Mon offre
        </p>
        <h2 className="reveal mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          Un montage adapté à vos besoins
        </h2>
        <p className="reveal mt-6 text-neutral-300 leading-relaxed">
          J'aide les créateurs de contenu à gagner{" "}
          <span className="blur-word">du temps</span> sur leurs vidéos, avec des
          montages dynamiques et pensés pour la rétention.
        </p>

        <div className="reveal mt-10 mx-auto max-w-md rounded-2xl bg-neutral-950 border border-white/10 p-8 text-left">
          <Sparkles className="h-7 w-7 text-white" strokeWidth={1.5} />
          <h3 className="mt-5 text-2xl font-bold">Pack Custom</h3>
          <p className="mt-3 text-neutral-300 leading-relaxed">
            Adaptation parfaite à vos besoins. Contenu défini ensemble selon vos
            spécifications.
          </p>
          <p className="mt-6 text-3xl font-bold">Sur devis</p>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText("jnox_pro");
                toast.success("Pseudo Discord copié : jnox_pro", {
                  description: "Ouverture de Discord…",
                });
              } catch {
                toast("Ajoute-moi sur Discord : jnox_pro");
              }
              window.open(
                "https://discord.com/users/1515056647998013613",
                "_blank",
                "noopener,noreferrer"
              );
            }}
            className="mt-6 inline-flex w-full items-center justify-center h-12 px-6 rounded-full bg-black text-white font-medium border border-white/40 hover:border-white hover:bg-white/5 transition"
          >
            Demander un devis
          </button>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      title: "Réception des rushs",
      text: "Vous m'envoyez tous les rushs vidéos, par le moyen de votre choix.",
    },
    {
      title: "Début du montage",
      text: "J'essaie de m'adapter au mieux à votre demande pour vous rendre un rendu qualitatif le plus tôt possible.",
    },
    {
      title: "Première version",
      text: "Je vous rends la V1, puis je prends en compte vos retours.",
    },
    {
      title: "Version finale",
      text: "Je vous rends la version finale, prête à poster et à faire des vues.",
    },
  ];


  const trackRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame: number | null = null;

    const updateProgress = () => {
      frame = null;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const anchor = vh * 0.5;
      const raw = (anchor - rect.top) / rect.height;
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (frame === null) {
        frame = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="process" className="px-5 py-20 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="reveal text-xs tracking-[0.2em] text-neutral-400 uppercase">
            Avantages
          </p>
          <h2 className="reveal mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Mon processus de travail
          </h2>
        </div>

        <ol
          ref={trackRef}
          className="mt-14 relative pl-10 sm:pl-16 border-l border-white/15"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute left-[-1px] top-0 w-[2px] bg-white origin-top"
            style={{ height: `${progress * 100}%` }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -left-[7px] h-3 w-3 rounded-full bg-white ring-4 ring-black shadow-[0_0_16px_rgba(255,255,255,0.7)]"
            style={{ top: `calc(${progress * 100}% - 6px)` }}
          />
          {steps.map(({ title, text }, i) => (
            <li key={title} className="reveal relative pb-20 last:pb-0">
              <span className="absolute -left-[5px] top-2 h-2 w-2 rounded-full bg-white/30" />
              <div className="text-6xl sm:text-7xl font-bold text-white/5 leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-neutral-300 leading-relaxed max-w-xl">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="temoignages" className="px-5 py-20 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="reveal text-xs tracking-[0.2em] text-neutral-400 uppercase">
            Témoignages
          </p>
          <h2 className="reveal mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Ils m'ont fait confiance
          </h2>
        </div>

        <figure className="reveal mt-12 relative mx-auto max-w-2xl rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-950 to-black p-8 sm:p-10">
          <Quote className="h-8 w-8 text-white/20" strokeWidth={1.5} />
          <blockquote className="mt-4 text-lg sm:text-xl leading-relaxed text-neutral-100">
            « Jnox a complètement transformé la qualité de mes vidéos. Son
            montage est ultra-dynamique, il a tout de suite compris mon univers
            et m'a fait gagner un temps fou. Je le recommande les yeux fermés ! »
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-500 via-fuchsia-500 to-cyan-400 flex items-center justify-center text-white font-bold">
              T
            </div>
            <div>
              <div className="font-semibold">Créatrice TikTok</div>
              <div className="text-sm bg-gradient-to-r from-pink-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent font-bold tracking-wide">
                +100K abonnés
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}


function About() {
  return (
    <section id="about" className="px-5 py-20 border-t border-white/5">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal text-xs tracking-[0.2em] text-neutral-400 uppercase">
          À propos
        </p>
        <h2 className="reveal mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          À propos de moi
        </h2>
        <p className="reveal mt-6 text-neutral-300 text-base sm:text-lg leading-relaxed">
          Moi c'est Jnox, j'ai 16 ans et je suis un monteur vidéo passionné.
          Après plusieurs années d'expérience, je maîtrise les outils
          professionnels pour donner vie à vos projets avec des montages
          dynamiques et percutants.
        </p>
      </div>
    </section>
  );
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function Footer() {
  return (
    <footer id="contact" className="px-5 py-10 border-t border-white/5">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-xl font-bold">Jnox</div>
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-sm text-neutral-300">
          <a
            href="mailto:jeanoam31@gmail.com"
            className="inline-flex items-center gap-2 hover:text-white transition"
          >
            <Mail className="h-4 w-4" />
            jeanoam31@gmail.com
          </a>
          <a
            href="https://discord.com/users/1515056647998013613"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white transition"
          >
            <DiscordIcon className="h-4 w-4" />
            jnox_pro
          </a>
          <a
            href="https://paypal.me/Jnoam973"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white transition"
          >
            <Wallet className="h-4 w-4" />
            @Jnoam973
          </a>
        </div>
        <p className="text-xs text-neutral-500">
          © {new Date().getFullYear()} Jnox.
        </p>
      </div>
    </footer>
  );
}
