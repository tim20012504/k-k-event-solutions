import { useState } from "react";
import { Spotlight, CalendarCheck2, BadgeCheck, Building2, Phone, Mail, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function KKELanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#leistungen", label: "Leistungen" },
    { href: "#why", label: "Warum wir" },
    { href: "#kontakt", label: "Kontakt" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-100 text-zinc-900">
      {/* Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 text-white shadow-sm shadow-amber-200">
              <Spotlight className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-semibold tracking-wide">K&K Event Solutions</div>
              <div className="text-xs text-zinc-500 -mt-0.5">Stilvoll. Dynamisch. Seriös.</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-zinc-700 hover:text-zinc-900 transition-colors">
                {item.label}
              </a>
            ))}
            <a href="#kontakt" className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 transition-colors">
              Angebot anfragen <ArrowRight className="h-4 w-4" />
            </a>
          </nav>

          <button onClick={() => setMenuOpen((v) => !v)} className="md:hidden inline-flex items-center justify-center rounded-xl border border-zinc-300 w-10 h-10">
            <span className="sr-only">Menü öffnen</span>
            <div className="i-lucide-menu" />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-zinc-200 bg-white/80 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
              {navItems.map((n) => (
                <a key={n.href} href={n.href} className="py-1 text-zinc-800" onClick={() => setMenuOpen(false)}>
                  {n.label}
                </a>
              ))}
              <a href="#kontakt" className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium bg-zinc-900 text-white">
                Angebot anfragen <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-yellow-600/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-semibold tracking-tight text-zinc-900"
          >
            Events, die <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600">beeindrucken</span> –
            Planung, Technik & Stil aus einer Hand.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-5 text-lg md:text-xl text-zinc-700 max-w-3xl"
          >
            K&K Event Solutions realisiert hochwertige Firmenveranstaltungen, Produktlaunches und Premium-Events – präzise geplant, stilvoll inszeniert und zuverlässig umgesetzt.
          </motion.p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#kontakt" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium bg-gradient-to-br from-zinc-900 to-zinc-700 text-white shadow">
              Jetzt unverbindlich anfragen <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#leistungen" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium border border-zinc-300 text-zinc-800 hover:bg-zinc-100">
              Leistungen ansehen
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-zinc-600">
            <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-amber-500"/> Zertifizierte Partner</span>
            <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-amber-500"/> Full‑Service Planung</span>
            <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-amber-500"/> Transparentes Budget</span>
          </div>
        </div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-semibold text-zinc-900">Unsere Leistungen</h2>
        <p className="mt-3 text-zinc-700 max-w-3xl">Von der Idee bis zur Live‑Show: Wir liefern Konzeption, Projektsteuerung, Location & Catering, Technik (Licht/Ton/Bühne), Künstler‑Booking und On‑Site‑Regie.</p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <CalendarCheck2 className="h-6 w-6"/>, title: "Business‑Events", desc: "Konferenzen, Kick‑offs, Galas & Teambuildings – professionell geplant und umgesetzt." },
            { icon: <Building2 className="h-6 w-6"/>, title: "Produktlaunches", desc: "Markenstark inszeniert: brandneue Produkte erlebbar machen – on‑site & hybrid." },
            { icon: <Spotlight className="h-6 w-6"/>, title: "Show & Technik", desc: "Licht, Ton, Bühne, Regie – verlässlich, sicher und auf den Punkt." },
          ].map((c) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md"
            >
              <div className="inline-flex items-center justify-center rounded-xl bg-amber-400/15 text-amber-700 p-2">
                {c.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">{c.title}</h3>
              <p className="mt-2 text-sm text-zinc-700">{c.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-500"/> Konzept & Projektplan</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-500"/> Budget & Timing im Griff</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-500"/> On‑Site‑Leitung & Regie</li>
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="bg-white/60 border-y border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-zinc-900">Warum K&K?</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { title: "Stil & Seriosität", text: "Elegante Inszenierung ohne Kitsch – klare Linien, starke Details, professioneller Auftritt." },
              { title: "Dynamik & Präzision", text: "Agiles Projektmanagement trifft zuverlässige Durchführung – wir liefern auf den Punkt." },
              { title: "Netzwerk & Technik", text: "Erprobte Partner, hochwertige Technik und erfahrene Crews für jede Eventgröße." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-zinc-900">{f.title}</h3>
                <p className="mt-2 text-sm text-zinc-700">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-zinc-900">Unverbindlich anfragen</h2>
            <p className="mt-3 text-zinc-700">Erzählen Sie uns kurz von Ihrem Vorhaben – wir melden uns mit Ideen, Terminen und einer ersten Budgeteinschätzung.</p>

            <div className="mt-6 space-y-3 text-sm text-zinc-700">
              <div className="flex items-center gap-3"><Phone className="h-4 w-4"/> +49 ··· ··· ····</div>
              <div className="flex items-center gap-3"><Mail className="h-4 w-4"/> hello@kkeventsolutions.de</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4"/> München · Bayern</div>
            </div>
          </div>

          <form className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-4">
              <label className="block">
                <span className="text-sm text-zinc-700">Name</span>
                <input className="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-400" placeholder="Ihr Name" />
              </label>
              <label className="block">
                <span className="text-sm text-zinc-700">E-Mail</span>
                <input type="email" className="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-400" placeholder="name@firma.de" />
              </label>
              <label className="block">
                <span className="text-sm text-zinc-700">Event-Typ & Termin</span>
                <input className="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-400" placeholder="z. B. Produktlaunch · 12.11.2025" />
              </label>
              <label className="block">
                <span className="text-sm text-zinc-700">Nachricht</span>
                <textarea rows={4} className="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-400" placeholder="Kurz Ihr Vorhaben beschreiben…" />
              </label>
              <button type="button" className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium bg-gradient-to-br from-amber-500 to-yellow-600 text-white shadow hover:brightness-105">
                Anfrage senden <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-zinc-500">Mit dem Absenden erklären Sie sich mit unserer Kontaktaufnahme einverstanden.</p>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-zinc-600">
          <div>© {new Date().getFullYear()} K&K Event Solutions</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-zinc-900">Impressum</a>
            <a href="#" className="hover:text-zinc-900">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
