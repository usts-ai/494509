import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KpiCards from '../components/KpiCards';
import ChartsPanel from '../components/ChartsPanel';
import PropertyList from '../components/PropertyList';
import ActivityFeed from '../components/ActivityFeed';
import MilaChat from '../components/MilaChat';

const Dashboard: React.FC = () => {
  const [active, setActive] = useState('vue');
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  const handleNavigate = (id: string) => {
    setActive(id);
    const map: Record<string, string> = {
      vue: 'section-vue',
      locatif: 'section-locatif',
      entreprise: 'section-charts',
      mila: 'section-mila',
      sync: 'section-sync',
    };
    const el = document.getElementById(map[id] || 'section-vue');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mila-root min-h-screen text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[#000d1f]" />
        <div className="absolute left-[-10%] top-[-10%] h-[55vh] w-[55vw] rounded-full bg-[#007BFF]/25 blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-10%] h-[45vh] w-[45vw] rounded-full bg-[#40E0D0]/15 blur-[110px]" />
        <div className="absolute left-1/3 top-1/2 h-[30vh] w-[30vw] -translate-y-1/2 rounded-full bg-[#00C9FF]/10 blur-[100px]" />
        <div className="mila-grid absolute inset-0 opacity-[0.18]" />
      </div>

      <Header active={active} onNavigate={handleNavigate} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <motion.section
          id="section-vue"
          ref={heroRef}
          style={{ y, opacity }}
          className="relative overflow-hidden rounded-3xl border border-white/10"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
              alt="Espace de travail moderne"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#001228]/95 via-[#002D62]/85 to-[#001228]/55" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,201,255,0.15),rgba(146,254,157,0.08))]" />
          </div>

          <div className="relative grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#40E0D0]/35 bg-[#40E0D0]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#40E0D0]"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#92FE9D]" />
                Plateforme synchronisée
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-[Syne] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                Pilotez votre entreprise
                <span className="block bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                  et votre parc locatif
                </span>
                avec MILA
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base"
              >
                Assistant intelligent multi-agents pour la gestion
                d&apos;entreprise et locative. Conversations, tableaux de bord
                et synchronisation web, Android et iOS — fidèles à votre
                charte.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 flex flex-wrap gap-3"
              >
                <button
                  type="button"
                  onClick={() => handleNavigate('mila')}
                  className="rounded-2xl bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-5 py-3 text-sm font-bold text-[#002D62] shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
                >
                  Parler à MILA
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('locatif')}
                  className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-[#40E0D0]/40 hover:bg-white/10"
                >
                  Explorer le parc
                </button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="grid grid-cols-2 gap-3 self-end"
            >
              {[
                { label: 'Appareils sync', value: '12' },
                { label: 'Agents actifs', value: '7' },
                { label: 'Score audit', value: '98' },
                { label: 'API health', value: 'OK' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.04 }}
                  className="rounded-2xl border border-white/15 bg-black/35 p-3 backdrop-blur-md sm:p-4"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <p className="text-[10px] uppercase tracking-wider text-white/45">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-[Syne] text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <section id="section-sync" className="scroll-mt-24">
          <KpiCards />
        </section>

        <section id="section-charts" className="scroll-mt-24">
          <ChartsPanel />
        </section>

        <section
          id="section-locatif"
          className="scroll-mt-24 grid grid-cols-1 gap-4 lg:grid-cols-5"
        >
          <div className="lg:col-span-3">
            <PropertyList />
          </div>
          <div className="lg:col-span-2">
            <ActivityFeed />
          </div>
        </section>

        <section
          id="section-mila"
          className="scroll-mt-24 grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          <MilaChat />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
              alt="Gestion locative"
              className="h-56 w-full object-cover sm:h-full sm:min-h-[320px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001228] via-[#002D62]/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#40E0D0]">
                Intégrations
              </p>
              <h3 className="mt-1 font-[Syne] text-xl font-bold text-white sm:text-2xl">
                Microsoft 365 & Google Workspace
              </h3>
              <p className="mt-2 max-w-md text-sm text-white/70">
                Synchronisation des agendas, documents et notifications push
                sur tous vos appareils, avec orchestration sécurisée des
                agents métier.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['OAuth2', 'JWT', 'RGPD', 'Hors ligne'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
