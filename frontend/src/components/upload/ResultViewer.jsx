import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw, Download, Sparkles, Layers, Clock, TrendingUp } from 'lucide-react';
import ConfidenceBar from '../common/ConfidenceBar';

export const ResultViewer = ({ imagePreviewUrl, prediction, onReset }) => {
  if (!prediction) return null;

  const topCandidates = prediction.top_candidates || [];
  const confidence = prediction.confidence || 0;
  const confidenceClass =
    confidence >= 0.7 ? { dot: 'bg-emerald-400', text: 'text-emerald-400', badge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' } :
    confidence >= 0.4 ? { dot: 'bg-amber-400',   text: 'text-amber-400',   badge: 'bg-amber-500/10 border-amber-500/30 text-amber-400' } :
                        { dot: 'bg-rose-400',     text: 'text-rose-400',    badge: 'bg-rose-500/10 border-rose-500/30 text-rose-400' };

  const handleDownload = () => {
    if (!imagePreviewUrl) return;
    const a = document.createElement('a');
    a.href = imagePreviewUrl;
    a.download = `asl-${prediction.predicted_label}-${Date.now()}.jpg`;
    a.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full glass-card rounded-2xl p-6 sm:p-8 border border-slate-800/60 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-400" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Inference Result</h3>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 text-slate-300 border border-slate-700/60 text-xs font-semibold hover:bg-slate-700 transition-colors">
            <Download className="w-3.5 h-3.5" />Save
          </button>
          <button onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 text-brand-300 border border-brand-500/25 text-xs font-semibold hover:bg-brand-500/20 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />New Upload
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: image */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 aspect-square flex items-center justify-center shadow-xl">
          {imagePreviewUrl
            ? <img src={imagePreviewUrl} alt="Uploaded gesture" className="w-full h-full object-cover" />
            : <span className="text-slate-500 text-xs">No preview</span>
          }
          {/* Badge overlay */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-4 left-4 right-4 p-3 rounded-xl backdrop-blur-md bg-slate-950/85 border border-slate-800 flex items-center justify-between"
          >
            <span className="text-xs text-slate-400">Predicted Sign</span>
            <span className="text-2xl font-extrabold gradient-text uppercase">{prediction.predicted_label}</span>
          </motion.div>
        </div>

        {/* Right: metrics */}
        <div className="space-y-4">
          {/* Main result */}
          <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Top Prediction</span>
              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${confidenceClass.badge}`}>
                <span className={`inline-block w-1.5 h-1.5 rounded-full ${confidenceClass.dot} mr-1.5 align-middle`} />
                {prediction.confidence_percentage}
              </span>
            </div>
            <div className="text-6xl font-black gradient-text uppercase tracking-tight">{prediction.predicted_label}</div>
            <ConfidenceBar confidence={confidence} showPercentage />
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Inference: <span className="text-slate-200 font-mono">{prediction.inference_time_ms}ms</span></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Status: <span className="text-emerald-400 font-semibold">Success</span></span>
              </div>
            </div>
          </div>

          {/* Top-K candidates */}
          {topCandidates.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-brand-400" />
                Top Probabilities
              </h4>
              <div className="space-y-2">
                {topCandidates.slice(0, 5).map((cand, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                    <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-black border ${idx === 0 ? 'bg-brand-500/20 border-brand-500/30 text-brand-300' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                      {idx + 1}
                    </span>
                    <span className="font-bold text-slate-200 uppercase flex-1">{cand.label}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: cand.percentage }}
                          transition={{ duration: 0.6, delay: idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-brand-500 to-cyan-500 rounded-full"
                        />
                      </div>
                      <span className="font-mono text-emerald-400 font-bold w-12 text-right">{cand.percentage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ResultViewer;
