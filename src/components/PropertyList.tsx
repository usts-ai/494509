import React from 'react';
import { motion } from 'framer-motion';
import { properties } from '../data/mock';

const PropertyList: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-[Syne] text-lg font-semibold text-white">
            Biens suivis
          </h2>
          <p className="text-xs text-white/45">
            Occupation et loyers en temps réel
          </p>
        </div>
        <button
          type="button"
          className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-medium text-[#40E0D0] transition hover:bg-[#40E0D0]/10"
        >
          Voir tout
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {properties.map((property, index) => (
          <motion.article
            key={property.id}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -4 }}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#001a3a]/60"
          >
            <div className="relative h-32 overflow-hidden sm:h-36">
              <img
                src={property.image}
                alt={property.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001228] via-[#001228]/40 to-transparent" />
              <span className="absolute left-3 top-3 rounded-lg bg-black/45 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                {property.type}
              </span>
            </div>
            <div className="space-y-2 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-white">{property.name}</h3>
                  <p className="text-xs text-white/45">{property.city}</p>
                </div>
                <p className="font-[Syne] text-sm font-bold text-[#40E0D0]">
                  {property.loyer}
                </p>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-white/50">
                  <span>Occupation</span>
                  <span className="font-semibold text-white">
                    {property.occupation}%
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${property.occupation}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};

export default PropertyList;
