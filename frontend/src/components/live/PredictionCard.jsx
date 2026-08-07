import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';
import ConfidenceBar from '../common/ConfidenceBar';
import Badge from '../common/Badge';

export const PredictionCard = ({ prediction }) => {
  const label = prediction?.stable_label || prediction?.predicted_label || 'nothing';
  const confidence = prediction?.confidence || 0;
  const isConfident = confidence >= 0.40;

  // Format label text for display
  let displayLabel = label;
  if (label === 'space') displayLabel = 'Space ␣';
  if (label === 'del') displayLabel = 'Delete ⌫';
  if (label === 'nothing') displayLabel = 'Waiting...';

  return (
    <div className="w-full glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Live AI Classifier</h3>
        </div>
        <Badge variant={isConfident ? 'success' : 'warning'}>
          {isConfident ? 'High Confidence' : 'Low Confidence'}
        </Badge>
      </div>

      {/* Main Alphabet Display Box */}
      <div className="relative py-6 flex flex-col items-center justify-center bg-slate-950/80 rounded-2xl border border-slate-800/80 shadow-inner overflow-hidden min-h-[160px]">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 via-indigo-500/10 to-cyan-400/10 blur-xl pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={label}
            initial={{ scale: 0.8, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="text-center z-10"
          >
            <span className="text-6xl sm:text-7xl font-black tracking-tight gradient-text font-sans uppercase drop-shadow-lg">
              {displayLabel}
            </span>
          </motion.div>
        </AnimatePresence>

        <span className="text-xs text-slate-500 font-mono mt-2">
          {prediction?.inference_time_ms ? `Inference: ${prediction.inference_time_ms} ms` : 'Awaiting input...'}
        </span>
      </div>

      {/* Confidence Bar */}
      <div className="space-y-4">
        <ConfidenceBar confidence={confidence} label="Prediction Confidence" />

        {/* Debouncing & Stability Note */}
        <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-brand-400" /> Frame Smoothing
          </span>
          <span className="font-semibold text-slate-200">
            {prediction?.is_stable ? 'Stable Majority Vote' : 'Filtering Noise...'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;
