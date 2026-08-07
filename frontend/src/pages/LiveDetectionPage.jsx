import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, CameraOff, Maximize2, Camera as Snap,
  Zap, Activity, Cpu, ShieldCheck, Volume2, VolumeX,
  RotateCcw, RefreshCw, Trash2, Pause, Play,
  Hand, MessageSquare, Keyboard, ChevronDown,
} from 'lucide-react';
import { useCamera } from '../context/CameraContext';
import { useWordFormation } from '../context/WordFormationContext';
import { useApp } from '../context/AppContext';
import WordFormationPanel from '../components/live/WordFormationPanel';

/* ── Animated Confidence Ring ─────────────────────────────── */
const ConfidenceRing = ({ value }) => {
  const r = 44;
  const circumference = 2 * Math.PI * r;
  const strokeDash = (value / 100) * circumference;
  const color = value >= 70 ? '#34d399' : value >= 40 ? '#fbbf24' : '#f87171';

  return (
    <svg width="108" height="108" viewBox="0 0 108 108" className="rotate-[-90deg]">
      <circle cx="54" cy="54" r={r} stroke="rgba(255,255,255,0.07)" strokeWidth="8" fill="none" />
      <motion.circle
        cx="54" cy="54" r={r}
        stroke={color}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: circumference - strokeDash }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  );
};

/* ── Prediction History Timeline ─────────────────────────── */
const PredictionTimeline = ({ items }) => (
  <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
    {items.length === 0
      ? <span className="text-xs text-slate-600 italic">No predictions yet…</span>
      : items.slice(-14).map((item, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black border transition-all ${
              i === items.slice(-14).length - 1
                ? 'bg-brand-500/20 border-brand-400 text-brand-300'
                : 'bg-slate-900 border-slate-700/60 text-slate-400'
            }`}
          >
            {item}
          </motion.div>
        ))
    }
  </div>
);

/* ══════════════════════════════════════════════════════════
   LIVE DETECTION PAGE
   ══════════════════════════════════════════════════════════ */
export const LiveDetectionPage = () => {
  const {
    videoRef, canvasRef, isCameraActive, startCamera, stopCamera,
    captureSnapshot, switchCamera, devices, selectedDeviceId,
    cameraError, fps, latencyMs, currentPrediction,
  } = useCamera();

  const { processPrediction, clearAll, currentLetter, currentWord, sentence } = useWordFormation();
  const { ttsEnabled, setTtsEnabled } = useApp();
  const [snapshots, setSnapshots] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [predTimeline, setPredTimeline] = useState([]);
  const containerRef = useRef(null);
  const predRef = useRef(null);

  // Feed stable predictions into WordFormation
  useEffect(() => {
    if (currentPrediction?.is_stable && currentPrediction.stable_label && currentPrediction.stable_label !== 'nothing') {
      processPrediction?.(currentPrediction.stable_label, currentPrediction.confidence);
      setPredTimeline(prev => {
        const next = [...prev, currentPrediction.stable_label];
        return next.slice(-30);
      });
    }
  }, [currentPrediction, processPrediction]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') { e.preventDefault(); isCameraActive ? stopCamera() : startCamera(); }
      if (e.code === 'KeyS') { e.preventDefault(); handleSnapshot(); }
      if (e.code === 'KeyV') { e.preventDefault(); setTtsEnabled?.(v => !v); }
      if (e.code === 'KeyC') { e.preventDefault(); clearAll?.(); setPredTimeline([]); }
      if (e.code === 'KeyF') { e.preventDefault(); toggleFullscreen(); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCameraActive, startCamera, stopCamera, clearAll, setTtsEnabled]);

  const handleSnapshot = () => {
    const url = captureSnapshot();
    if (url) setSnapshots(prev => [url, ...prev.slice(0, 4)]);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const label = currentPrediction?.stable_label || currentPrediction?.predicted_label || 'nothing';
  const confidence = Math.round((currentPrediction?.confidence || 0) * 100);
  const isStable = !!currentPrediction?.is_stable;
  const displayLabel = label === 'nothing' ? '—' : label === 'del' ? '⌫' : label === 'space' ? '·' : label;
  const confidenceColor = confidence >= 70 ? 'text-emerald-400' : confidence >= 40 ? 'text-amber-400' : 'text-rose-400';

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col" ref={containerRef}>
      <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-5 flex-1">

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-100 flex items-center gap-2">
              <Camera className="w-6 h-6 text-brand-400" />
              Live <span className="gradient-text">ASL Detection</span>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">Real-time webcam inference • Temporal smoothing • Word formation</p>
          </div>
          {/* Keyboard hint */}
          <div className="hidden xl:flex items-center gap-2 text-xs text-slate-500">
            <Keyboard className="w-3.5 h-3.5" />
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">Space</kbd> toggle &nbsp;
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">S</kbd> snap &nbsp;
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">C</kbd> clear</span>
          </div>
        </div>

        {/* Main 3-column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_340px_280px] gap-5 flex-1">

          {/* ─ LEFT: Camera feed ─ */}
          <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800/60 flex flex-col gap-4">
            {/* Hidden canvas */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Video + HUD */}
            <div className="relative w-full aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center group">
              <video
                ref={videoRef}
                playsInline muted
                className={`w-full h-full object-cover transform -scale-x-100 ${isCameraActive ? 'opacity-100' : 'hidden'}`}
              />

              {/* Camera off empty state */}
              {!isCameraActive && (
                <div className="flex flex-col items-center gap-5 text-center p-8">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="relative"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-600/20 to-cyan-500/20 border border-brand-500/25 flex items-center justify-center">
                      <CameraOff className="w-9 h-9 text-slate-400" />
                    </div>
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-200">Camera Offline</h3>
                    <p className="text-xs text-slate-400 max-w-xs">Click start or press Space to initialise the webcam stream.</p>
                  </div>
                  <button
                    onClick={() => startCamera()}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    <Camera className="w-4 h-4" />
                    Start Camera
                  </button>
                  {cameraError && <p className="text-xs text-rose-400">{cameraError}</p>}
                </div>
              )}

              {/* LIVE HUDs */}
              {isCameraActive && (
                <>
                  {/* Animated scan line */}
                  <motion.div
                    className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-brand-400/60 to-transparent pointer-events-none"
                    animate={{ top: ['10%', '90%', '10%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* Top-left: status */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 z-20">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE
                    </span>
                    {isStable && (
                      <span className="flex items-center gap-1 px-2 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-brand-500/30 text-brand-300 text-[11px] font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        STABLE
                      </span>
                    )}
                  </div>

                  {/* Top-right: FPS + Latency */}
                  <div className="absolute top-3 right-3 flex items-center gap-2 z-20 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800/80 text-[11px] font-mono">
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <Zap className="w-3 h-3" />{fps} FPS
                    </span>
                    <span className="text-slate-600">|</span>
                    <span className="text-cyan-400 flex items-center gap-1">
                      <Activity className="w-3 h-3" />{latencyMs}ms
                    </span>
                  </div>

                  {/* Hover controls */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={handleSnapshot} title="Snapshot" className="p-2 rounded-xl bg-slate-950/80 backdrop-blur-md text-slate-200 hover:text-white border border-slate-700/50 hover:border-slate-500">
                      <Snap className="w-4 h-4" />
                    </button>
                    <button onClick={toggleFullscreen} title="Fullscreen" className="p-2 rounded-xl bg-slate-950/80 backdrop-blur-md text-slate-200 hover:text-white border border-slate-700/50 hover:border-slate-500">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Camera Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/60">
              <div className="flex items-center gap-2">
                {isCameraActive ? (
                  <button onClick={stopCamera} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/20 transition-colors">
                    <CameraOff className="w-3.5 h-3.5" />Stop
                  </button>
                ) : (
                  <button onClick={() => startCamera()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-500 transition-colors">
                    <Camera className="w-3.5 h-3.5" />Start Camera
                  </button>
                )}
                {isCameraActive && (
                  <button onClick={handleSnapshot} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 text-slate-300 border border-slate-700/60 text-xs font-semibold hover:bg-slate-700 transition-colors">
                    <Snap className="w-3.5 h-3.5" />Snap
                  </button>
                )}
                <button onClick={() => { clearAll?.(); setPredTimeline([]); }} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 text-slate-300 border border-slate-700/60 text-xs font-semibold hover:bg-slate-700 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />Clear
                </button>
              </div>

              <div className="flex items-center gap-2">
                {devices.length > 1 && (
                  <select value={selectedDeviceId} onChange={(e) => switchCamera(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-brand-500">
                    {devices.map((d, i) => (
                      <option key={d.deviceId} value={d.deviceId}>{d.label || `Camera ${i + 1}`}</option>
                    ))}
                  </select>
                )}
                <button
                  onClick={() => setTtsEnabled?.(v => !v)}
                  title="Toggle TTS"
                  className={`p-2 rounded-xl border text-xs transition-colors ${ttsEnabled ? 'bg-brand-500/15 border-brand-500/30 text-brand-400' : 'bg-slate-800/80 border-slate-700/60 text-slate-400'}`}
                >
                  {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Prediction Timeline */}
            <div className="space-y-2">
              <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Prediction Timeline</span>
              <PredictionTimeline items={predTimeline} />
            </div>

            {/* Snapshots row */}
            {snapshots.length > 0 && (
              <div className="flex gap-2 overflow-x-auto py-1">
                {snapshots.map((url, i) => (
                  <img key={i} src={url} alt={`Snapshot ${i + 1}`}
                    className="h-16 w-16 object-cover rounded-xl border border-slate-700/60 shrink-0" />
                ))}
              </div>
            )}
          </div>

          {/* ─ CENTER: Prediction + Word Formation ─ */}
          <div className="flex flex-col gap-5">
            {/* Prediction Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800/60 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-brand-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Classifier</span>
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                  confidence >= 70 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                  confidence >= 40 ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                                     'bg-rose-500/10 border-rose-500/30 text-rose-400'
                }`}>
                  {confidence >= 70 ? 'High' : confidence >= 40 ? 'Medium' : 'Low'} Confidence
                </span>
              </div>

              {/* Big letter + ring */}
              <div className="relative bg-slate-950/70 rounded-2xl border border-slate-800 flex flex-col items-center justify-center gap-3 py-6 overflow-hidden min-h-[180px]">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/8 via-transparent to-cyan-500/8 pointer-events-none" />
                <div className="relative">
                  <ConfidenceRing value={confidence} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={displayLabel}
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className="text-5xl font-black gradient-text uppercase leading-none"
                      >
                        {displayLabel}
                      </motion.span>
                    </AnimatePresence>
                    <span className={`text-xs font-bold mt-0.5 ${confidenceColor}`}>
                      {confidence}%
                    </span>
                  </div>
                </div>
                {currentPrediction?.inference_time_ms && (
                  <span className="text-[11px] text-slate-500 font-mono">
                    Inference: {currentPrediction.inference_time_ms}ms
                  </span>
                )}
              </div>

              {/* Stability indicator */}
              <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
                  Frame Smoothing
                </span>
                <span className={`font-semibold ${isStable ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {isStable ? '✓ Majority Vote' : 'Filtering…'}
                </span>
              </div>
            </div>

            {/* Word Formation Panel */}
            <WordFormationPanel />
          </div>

          {/* ─ RIGHT: Session Stats (xl only) ─ */}
          <div className="hidden xl:flex flex-col gap-5">
            {/* Session Stats */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800/60 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800/60 pb-3">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Session Stats</span>
              </div>
              {[
                { label: 'Current FPS', value: fps || 0, unit: 'fps', color: 'text-emerald-400' },
                { label: 'API Latency', value: latencyMs || 0, unit: 'ms', color: 'text-cyan-400' },
                { label: 'Confidence', value: confidence, unit: '%', color: confidenceColor },
                { label: 'Word Length', value: currentWord?.length || 0, unit: 'ch', color: 'text-brand-400' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{stat.label}</span>
                  <span className={`font-bold font-mono ${stat.color}`}>{stat.value}{stat.unit}</span>
                </div>
              ))}
            </div>

            {/* Quick tip */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800/60 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Hand className="w-4 h-4 text-brand-400" />
                Pro Tips
              </span>
              {[
                'Position your hand clearly in frame',
                'Use good lighting on your hand',
                'Hold each sign for 0.5s',
                'Hold still between letters',
              ].map((tip, i) => (
                <p key={i} className="text-xs text-slate-400 flex gap-2">
                  <span className="text-brand-500 shrink-0">→</span>{tip}
                </p>
              ))}
            </div>

            {/* Model info */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800/60 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-violet-400" />
                Model Info
              </span>
              {[
                { label: 'Architecture', value: 'Custom CNN' },
                { label: 'Input Size', value: '64×64 px' },
                { label: 'Classes', value: '29 signs' },
                { label: 'Accuracy', value: '98.7%' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{item.label}</span>
                  <span className="font-mono font-bold text-slate-200">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LiveDetectionPage;
