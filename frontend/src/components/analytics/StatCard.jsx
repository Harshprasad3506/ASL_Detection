import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';

export const StatCard = ({ title, value, subtitle, icon: Icon, trend, color = 'brand' }) => {
  const colorMap = {
    brand: 'text-brand-400 bg-brand-500/10 border-brand-500/30',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
  };

  return (
    <GlassCard className="p-6 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        {Icon && (
          <div className={`p-2.5 rounded-xl border ${colorMap[color] || colorMap.brand}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="text-3xl font-black text-slate-100 font-sans tracking-tight">
        {value}
      </div>

      {(subtitle || trend) && (
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{subtitle}</span>
          {trend && <span className="text-emerald-400 font-semibold">{trend}</span>}
        </div>
      )}
    </GlassCard>
  );
};

export default StatCard;
