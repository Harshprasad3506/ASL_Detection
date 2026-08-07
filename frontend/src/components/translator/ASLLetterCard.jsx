import React from 'react';
import { motion } from 'framer-motion';

export const ASLLetterCard = ({ char, isActive = false, className = '' }) => {
  const cleanChar = (char || '').toUpperCase();
  const isSpecial = [' ', 'DEL', 'SPACE', 'NOTHING'].includes(cleanChar);

  // Asset path resolving
  let assetName = cleanChar;
  if (cleanChar === ' ') assetName = 'space';
  if (cleanChar === 'SPACE') assetName = 'space';
  if (cleanChar === 'DEL') assetName = 'del';
  if (cleanChar === 'NOTHING') assetName = 'fallback';

  const svgSrc = `/asl/${assetName}.svg`;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      animate={isActive ? { scale: 1.1, borderColor: '#6366f1' } : { scale: 1 }}
      className={`relative rounded-2xl glass-card p-3 flex flex-col items-center justify-center border transition-all ${
        isActive
          ? 'bg-brand-500/20 border-brand-400 shadow-xl shadow-brand-500/20 ring-2 ring-brand-500/50'
          : 'border-slate-800 bg-slate-950/60'
      } ${className}`}
    >
      <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-900/80 flex items-center justify-center border border-slate-800 p-2">
        <img
          src={svgSrc}
          alt={`ASL sign for ${cleanChar}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/asl/fallback.svg';
          }}
          className="w-full h-full object-contain"
        />
      </div>

      <span className="mt-2 text-lg font-black gradient-text font-sans uppercase tracking-widest">
        {cleanChar === ' ' ? 'SPACE' : cleanChar}
      </span>
    </motion.div>
  );
};

export default ASLLetterCard;
