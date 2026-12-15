import React from 'react';
import { motion } from 'framer-motion';
import { kpis } from '../data/mock';

const KpiCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi, index) => (
        <motion.article
          key={kpi.id}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 * index, duration: 0.45, ease: 'easeOut' }}
          whileHover={{ y: -6, scale: 1.015 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-xl shadow-black/20 backdrop-blur-md sm:p-5"
        >
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#00C9FF]/20 to-transparent opacity-0 blur-2xl transition group-hover:opacity-100" />
          <p className="text-xs font-medium uppercase tracking-wider text-white/50">
            {kpi.label}
          </p>
          <p className="mt-2 font-[Syne] text-2xl font-bold text-white sm:text-3xl">
            {kpi.value}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${
                kpi.positive
                  ? 'bg-[#92FE9D]/15 text-[#92FE9D]'
                  : 'bg-[#FF5252]/15 text-[#FF8A80]'
              }`}
            >
              {kpi.delta}
            </span>
            <span className="text-xs text-white/40">{kpi.hint}</span>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default KpiCards;
