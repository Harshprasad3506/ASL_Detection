import React from 'react';
import { Settings, Server, Moon, Sun, Volume2, Sliders, Keyboard, Camera, Zap, Mic } from 'lucide-react';
import Container from '../components/layout/Container';
import GlassCard from '../components/common/GlassCard';
import { useApp } from '../context/AppContext';

export const SettingsPage = () => {
  const {
    theme,
    setTheme,
    backendUrl,
    setBackendUrl,
    backendStatus,
    confidenceThreshold,
    setConfidenceThreshold,
    ttsEnabled,
    setTtsEnabled,
    ttsSpeed,
    setTtsSpeed,
    ttsPitch,
    setTtsPitch,
    ttsVolume,
    setTtsVolume,
    fpsLimit,
    setFpsLimit,
    animationSpeed,
    setAnimationSpeed,
  } = useApp();

  return (
    <Container className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-100 font-sans flex items-center gap-3">
          <Settings className="w-7 h-7 text-brand-400" />
          System <span className="gradient-text">Settings</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Customize backend connection, speech synthesis engine, confidence thresholds, camera, and UI accessibility.
        </p>
      </div>

      <div className="space-y-6">
        {/* Backend Connection */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Server className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">FastAPI Backend Connection</h3>
          </div>
          <div className="space-y-2">
            <label className="block text-xs text-slate-400">API Base URL</label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={backendUrl}
                onChange={(e) => setBackendUrl(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border shrink-0 ${
                  backendStatus.isOnline
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {backendStatus.isOnline ? 'Connected' : 'Offline'}
              </span>
            </div>
          </div>
        </GlassCard>

        {/* Theme */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sun className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Theme & Accessibility</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'dark', label: 'Dark Mode', icon: Moon },
              { id: 'light', label: 'Light Mode', icon: Sun },
              { id: 'high-contrast', label: 'High Contrast', icon: Sun },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-2 transition-all ${
                    theme === t.id
                      ? 'bg-brand-600/20 text-brand-300 border-brand-500'
                      : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Confidence Threshold */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sliders className="w-5 h-5 text-brand-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Prediction Confidence Threshold</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Minimum Softmax Confidence to Accept</span>
              <span className="font-mono text-emerald-400 font-bold">{Math.round(confidenceThreshold * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.20"
              max="0.90"
              step="0.05"
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(parseFloat(e.target.value))}
              className="w-full accent-brand-500 bg-slate-800 rounded-lg"
            />
          </div>
        </GlassCard>

        {/* Voice / TTS Settings */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Volume2 className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Text-to-Speech Engine</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex flex-col gap-2">
              <span className="text-slate-400 font-semibold">Speech Rate</span>
              <input type="range" min="0.5" max="2.0" step="0.25" value={ttsSpeed}
                onChange={(e) => setTtsSpeed(parseFloat(e.target.value))}
                className="accent-brand-500 bg-slate-800 rounded-lg" />
              <span className="font-mono text-brand-400 font-bold">{ttsSpeed}x</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-slate-400 font-semibold">Voice Pitch</span>
              <input type="range" min="0.5" max="1.5" step="0.1" value={ttsPitch}
                onChange={(e) => setTtsPitch(parseFloat(e.target.value))}
                className="accent-cyan-500 bg-slate-800 rounded-lg" />
              <span className="font-mono text-cyan-400 font-bold">{ttsPitch}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-slate-400 font-semibold">Volume</span>
              <input type="range" min="0" max="1.0" step="0.1" value={ttsVolume}
                onChange={(e) => setTtsVolume(parseFloat(e.target.value))}
                className="accent-emerald-500 bg-slate-800 rounded-lg" />
              <span className="font-mono text-emerald-400 font-bold">{Math.round(ttsVolume * 100)}%</span>
            </div>
          </div>
        </GlassCard>

        {/* Camera & Stream Settings */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Camera className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Camera & Stream Settings</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Frame Send Rate Limit</span>
              <span className="font-mono text-brand-400 font-bold">{fpsLimit} FPS</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={fpsLimit}
              onChange={(e) => setFpsLimit(parseInt(e.target.value))}
              className="w-full accent-brand-500 bg-slate-800 rounded-lg"
            />
          </div>
        </GlassCard>

        {/* Animation Speed */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Zap className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">ASL Animator Speed</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Default Letter Transition Speed</span>
              <span className="font-mono text-amber-400 font-bold">{animationSpeed}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.25"
              value={animationSpeed}
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
              className="w-full accent-amber-500 bg-slate-800 rounded-lg"
            />
          </div>
        </GlassCard>

        {/* Keyboard Shortcuts */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Keyboard className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Keyboard Shortcuts</h3>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            {[
              { key: 'Space', desc: 'Toggle Camera Stream' },
              { key: 'S', desc: 'Take Snapshot' },
              { key: 'V', desc: 'Toggle Text-to-Speech Mute' },
              { key: 'C', desc: 'Clear Prediction History' },
              { key: 'M', desc: 'Open STT Microphone' },
              { key: 'Esc', desc: 'Close Modal / Fullscreen' },
            ].map((shortcut, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400">{shortcut.desc}</span>
                <kbd className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-brand-300 font-mono font-bold">
                  {shortcut.key}
                </kbd>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </Container>
  );
};

export default SettingsPage;
