import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { chatMessages } from '../data/mock';

const MilaChat: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (visibleCount >= chatMessages.length) {
      setTyping(false);
      return;
    }
    setTyping(true);
    const timer = window.setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 900 + visibleCount * 400);
    return () => window.clearTimeout(timer);
  }, [visibleCount]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#40E0D0]/25 bg-gradient-to-b from-[#002D62]/80 to-[#001228] p-4 shadow-[0_0_40px_rgba(0,201,255,0.12)] backdrop-blur-md sm:p-5"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#007BFF]">
          <span className="font-[Syne] text-base font-bold text-white">AI</span>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#001228] bg-[#92FE9D]" />
        </div>
        <div>
          <h2 className="font-[Syne] text-lg font-semibold text-white">
            Assistant MILA
          </h2>
          <p className="text-[11px] text-[#40E0D0]">
            Orchestrateur multi-agents · en ligne
          </p>
        </div>
      </div>

      <div className="flex min-h-[240px] flex-1 flex-col gap-3 overflow-y-auto pr-1">
        <AnimatePresence>
          {chatMessages.slice(0, visibleCount).map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === 'mila'
                  ? 'self-start border border-white/10 bg-white/10 text-white/90'
                  : 'self-end bg-gradient-to-r from-[#007BFF] to-[#00C9FF] text-white'
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && (
          <div className="flex items-center gap-1 self-start rounded-2xl bg-white/10 px-3 py-2">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-[#40E0D0]"
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 p-2">
        <input
          type="text"
          readOnly
          placeholder="Demandez à MILA…"
          className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-white/35"
        />
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="shrink-0 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-3 py-2 text-xs font-bold text-[#002D62]"
        >
          Envoyer
        </motion.button>
      </div>
    </motion.section>
  );
};

export default MilaChat;
