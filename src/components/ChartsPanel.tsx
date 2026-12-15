import React from 'react';
import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { portfolioSplit, revenueSeries } from '../data/mock';

const tooltipStyle = {
  background: '#001a3a',
  border: '1px solid rgba(64,224,208,0.35)',
  borderRadius: 12,
  color: '#fff',
  fontSize: 12,
};

const ChartsPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5 lg:col-span-3"
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-[Syne] text-lg font-semibold text-white">
              Évolution des revenus
            </h2>
            <p className="text-xs text-white/45">
              Revenus locatifs et charges — année en cours
            </p>
          </div>
          <div className="flex gap-3 text-[11px] text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00C9FF]" /> Revenus
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#7B1FA2]" /> Charges
            </span>
          </div>
        </div>
        <div className="h-56 w-full sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueSeries}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00C9FF" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#00C9FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="chgGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7B1FA2" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#7B1FA2" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="mois"
                tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                width={36}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) =>
                  `${Number(value ?? 0).toLocaleString('fr-FR')} €`
                }
              />
              <Area
                type="monotone"
                dataKey="revenus"
                stroke="#00C9FF"
                strokeWidth={2.5}
                fill="url(#revGrad)"
                name="Revenus"
              />
              <Area
                type="monotone"
                dataKey="charges"
                stroke="#B39DDB"
                strokeWidth={2}
                fill="url(#chgGrad)"
                name="Charges"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5 lg:col-span-2"
      >
        <h2 className="font-[Syne] text-lg font-semibold text-white">
          Répartition du patrimoine
        </h2>
        <p className="mb-2 text-xs text-white/45">Par typologie d&apos;actifs</p>
        <div className="relative mx-auto h-48 w-full sm:h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={portfolioSplit}
                dataKey="value"
                nameKey="name"
                innerRadius="58%"
                outerRadius="82%"
                paddingAngle={4}
                stroke="none"
              >
                {portfolioSplit.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => `${value ?? 0} %`}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-[Syne] text-2xl font-bold text-white">247</span>
            <span className="text-[10px] uppercase tracking-wider text-white/45">
              lots
            </span>
          </div>
        </div>
        <ul className="mt-2 grid grid-cols-2 gap-2">
          {portfolioSplit.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2 text-xs text-white/70"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: item.color }}
              />
              {item.name}
              <span className="ml-auto font-semibold text-white">
                {item.value}%
              </span>
            </li>
          ))}
        </ul>
      </motion.section>
    </div>
  );
};

export default ChartsPanel;
