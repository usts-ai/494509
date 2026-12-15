import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'GitHub', href: '#' },
];

const links = [
  { label: 'Confidentialité', href: '#' },
  { label: 'Mentions légales', href: '#' },
  { label: 'RGPD', href: '#' },
  { label: 'Support', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/10 bg-[#001228]">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-[#007BFF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 top-0 h-32 w-32 rounded-full bg-[#40E0D0]/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-[Syne] text-2xl font-bold text-white">MILA</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
            Assistant intelligent pour la gestion d&apos;entreprise et la
            gestion locative. Synchronisé sur web, Android et iOS.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#40E0D0]">
            Légal
          </p>
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                >
                  <span className="h-px w-0 bg-[#00C9FF] transition-all group-hover:w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#40E0D0]">
            Réseaux
          </p>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/80 transition hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 hover:text-white"
              >
                {s.label}
              </motion.a>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/40">
            © {new Date().getFullYear()} MILA — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
