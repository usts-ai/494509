import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navItems } from '../data/mock';

type HeaderProps = {
  active: string;
  onNavigate: (id: string) => void;
};

const Header: React.FC<HeaderProps> = ({ active, onNavigate }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#001a3a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#007BFF] shadow-[0_0_24px_rgba(0,201,255,0.45)]">
            <span className="font-[Syne] text-lg font-bold text-white">M</span>
            <motion.span
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <div>
            <p className="font-[Syne] text-lg font-bold tracking-tight text-white sm:text-xl">
              MILA
            </p>
            <p className="hidden text-[10px] uppercase tracking-[0.2em] text-[#40E0D0]/80 sm:block">
              Assistant intelligent
            </p>
          </div>
        </motion.div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="relative rounded-xl px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-xl bg-white/10 ring-1 ring-[#40E0D0]/40"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="hidden rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-4 py-2 text-sm font-semibold text-[#002D62] shadow-lg shadow-cyan-500/20 sm:inline-flex"
          >
            Nouveau brief
          </motion.button>
          <div className="hidden h-9 w-9 overflow-hidden rounded-full ring-2 ring-[#40E0D0]/50 sm:block">
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=200&q=80"
              alt="Profil"
              className="h-full w-full object-cover"
            />
          </div>
          <button
            type="button"
            aria-label="Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    active === item.id
                      ? 'bg-gradient-to-r from-[#007BFF]/30 to-[#40E0D0]/20 text-white'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
