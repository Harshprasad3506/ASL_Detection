import React from 'react';
import { motion } from 'framer-motion';

export const ConfidenceBar = ({ confidence = 0, label, showPercentage = true }) => {
  const percentage = Math.min(100, Math.max(0, Math.round(confidence * 100)));

  // Dynamic Color Gradient based on confidence
  let colorGradient = 'from-emerald-500 to-teal-400';
  if (percentage < 40) {
    colorGradient = 'from-rose-500 to-red-400';
  } else if (percentage < 70) {
    colorGradient = 'from-amber-500 to-yellow-400';
  }

  return (
    <div className="w-full space-y-1.5">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
          <span>{label}</span>
          {showPercentage && <span className="font-mono text-emerald-400 font-bold">{percentage}%</span>}
        </div>
      )}
      <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${colorGradient} shadow-sm`}
        />
      </div>
    </div>
  );
};

export default ConfidenceBar;
