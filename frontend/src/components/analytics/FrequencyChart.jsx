import React from 'react';
import { motion } from 'framer-motion';

export const FrequencyChart = ({ frequencyMap = {} }) => {
  const entries = Object.entries(frequencyMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10); // top 10 letters

  const maxVal = entries.length > 0 ? Math.max(...entries.map((e) => e[1])) : 1;

  if (entries.length === 0) {
    return (
      <div className="py-12 text-center text-xs text-slate-500">
        No frequency data available yet. Start detecting signs to populate analytics.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
        Top Predicted ASL Signs Frequency
      </div>

      <div className="space-y-3">
        {entries.map(([label, count], idx) => {
          const pct = Math.round((count / maxVal) * 100);
          return (
            <div key={label} className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-200 font-sans uppercase">
                  Sign {label}
                </span>
                <span className="font-mono text-cyan-400 font-bold">{count} times</span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-600 via-indigo-500 to-cyan-400 shadow-sm"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FrequencyChart;
