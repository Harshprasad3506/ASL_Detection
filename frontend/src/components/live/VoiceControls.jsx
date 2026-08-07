import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sliders, Mic } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import speechService from '../../services/speechService';

export const VoiceControls = () => {
  const {
    ttsEnabled,
    setTtsEnabled,
    ttsSpeed,
    setTtsSpeed,
    ttsPitch,
    setTtsPitch,
    ttsVolume,
    setTtsVolume,
    selectedVoice,
    setSelectedVoice,
  } = useApp();

  const [availableVoices, setAvailableVoices] = useState([]);

  useEffect(() => {
    const voices = speechService.getVoices();
    setAvailableVoices(voices);
  }, []);

  return (
    <div className="w-full glass-card rounded-2xl p-4 border border-slate-800 space-y-4 text-xs">
      {/* Top Toggle Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => setTtsEnabled(!ttsEnabled)}
          className={`p-2.5 rounded-xl border flex items-center gap-2 font-semibold transition-colors ${
            ttsEnabled
              ? 'bg-brand-500/20 text-brand-300 border-brand-500/40'
              : 'bg-slate-900 text-slate-500 border-slate-800'
          }`}
        >
          {ttsEnabled ? <Volume2 className="w-4 h-4 text-brand-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          <span>{ttsEnabled ? 'Voice Output ON' : 'Voice Muted'}</span>
        </button>

        {/* Voice Selector Dropdown */}
        {availableVoices.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Voice:</span>
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none max-w-[180px] truncate"
            >
              <option value="">Default English Voice</option>
              {availableVoices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Sliders Grid: Speed, Pitch, Volume */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80">
        {/* Speed */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium w-12">Speed:</span>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.25"
            value={ttsSpeed}
            onChange={(e) => setTtsSpeed(parseFloat(e.target.value))}
            className="flex-1 accent-brand-500 bg-slate-800 rounded-lg"
          />
          <span className="font-mono text-brand-400 font-bold w-8">{ttsSpeed}x</span>
        </div>

        {/* Pitch */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium w-12">Pitch:</span>
          <input
            type="range"
            min="0.5"
            max="1.5"
            step="0.1"
            value={ttsPitch}
            onChange={(e) => setTtsPitch(parseFloat(e.target.value))}
            className="flex-1 accent-cyan-500 bg-slate-800 rounded-lg"
          />
          <span className="font-mono text-cyan-400 font-bold w-8">{ttsPitch}</span>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium w-12">Volume:</span>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.1"
            value={ttsVolume}
            onChange={(e) => setTtsVolume(parseFloat(e.target.value))}
            className="flex-1 accent-emerald-500 bg-slate-800 rounded-lg"
          />
          <span className="font-mono text-emerald-400 font-bold w-8">
            {Math.round(ttsVolume * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default VoiceControls;
