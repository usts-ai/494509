import React from 'react';
import { motion } from 'framer-motion';
import { activities } from '../data/mock';

const colors = {
  success: 'bg-[#92FE9D]',
  alert: 'bg-[#FF8A80]',
  info: 'bg-[#00C9FF]',
};

const ActivityFeed: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5"
    >
      <h2 className="font-[Syne] text-lg font-semibold text-white">
        Activité récente
      </h2>
      <p className="mb-4 text-xs text-white/45">
        Événements orchestrés par les agents MILA
      </p>
      <ul className="space-y-3">
        {activities.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-white/10 hover:bg-white/[0.03]"
          >
            <span
              className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${colors[item.type]} shadow-[0_0_10px_currentColor]`}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white/90">{item.title}</p>
              <p className="text-[11px] text-white/40">{item.time}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
};

export default ActivityFeed;
