import React from 'react';
import { motion } from 'framer-motion';

export const ASLSignCard = ({ item, onClick }) => {
  const { label, name, category, svg } = item;

  return (
    <motion.div
      whileHover={{ scale: 1.05, translateY: -4 }}
      onClick={() => onClick && onClick(item)}
      className="glass-card rounded-2xl p-4 border border-slate-800 hover:border-brand-500/50 cursor-pointer transition-all flex flex-col items-center justify-between space-y-3 group"
    >
      {/* SVG Image Box */}
      <div className="w-full aspect-square rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex items-center justify-center overflow-hidden relative shadow-inner">
        <img
          src={svg}
          alt={`ASL Sign ${label}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/asl/fallback.svg';
          }}
          className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Label and Name */}
      <div className="text-center">
        <h4 className="text-lg font-black gradient-text font-sans uppercase tracking-wider">
          {label}
        </h4>
        <p className="text-[11px] text-slate-400 font-medium mt-0.5">{name}</p>
      </div>

      {/* Category Tag */}
      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-500 font-mono">
        {category}
      </span>
    </motion.div>
  );
};

export default ASLSignCard;
