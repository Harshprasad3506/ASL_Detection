import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Type, Play, Pause, SkipBack, SkipForward, RotateCcw, Maximize2, Sparkles, ArrowRight } from 'lucide-react';
import Container from '../components/layout/Container';
import TextToASLAnimator from '../components/translator/TextToASLAnimator';

const PRESETS = [
  'HELLO', 'THANK YOU', 'PLEASE', 'GOOD MORNING', 'NICE TO MEET YOU',
  'MY NAME IS', 'HOW ARE YOU', 'I LOVE YOU', 'HELP ME', 'GOODBYE',
];

export const TextToASLPage = () => {
  const [inputText, setInputText] = useState('HELLO ASL');
  const [submitted, setSubmitted] = useState('HELLO ASL');
  const [speed, setSpeed] = useState(1.0);
  const MAX = 120;

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (inputText.trim()) setSubmitted(inputText.toUpperCase().trim());
  };

  return (
    <Container className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-3">
          <Type className="w-3.5 h-3.5 text-brand-400" />
          Text → ASL Translator
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-100">
          Text to <span className="gradient-text">ASL Animator</span>
        </h1>
        <p className="text-sm text-slate-400">
          Type any word or phrase and watch it animate through ASL fingerspelling signs in sequence.
        </p>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 border border-slate-800/60 space-y-4">
        <div className="relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value.slice(0, MAX))}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
            placeholder="Type a word or phrase to animate in ASL…"
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 text-base resize-none focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono tracking-wider placeholder:text-slate-600"
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-500 font-mono">
            {inputText.length}/{MAX}
          </div>
        </div>

        {/* Speed */}
        <div className="flex items-center gap-4 text-xs">
          <span className="text-slate-400 shrink-0">Speed</span>
          <input type="range" min="0.5" max="3" step="0.25" value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="flex-1 accent-brand-500 bg-slate-800 rounded-lg" />
          <span className="font-mono text-brand-400 font-bold w-10 text-right">{speed}x</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Presets */}
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p} type="button"
                onClick={() => { setInputText(p); setSubmitted(p); }}
                className="px-3 py-1 rounded-xl border border-slate-700/60 text-xs text-slate-400 hover:text-slate-100 hover:border-brand-500/40 hover:bg-brand-500/10 transition-colors font-mono"
              >
                {p}
              </button>
            ))}
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Play className="w-4 h-4" />
            Animate
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      {/* Animator */}
      <TextToASLAnimator text={submitted} speed={speed} autoPlay />
    </Container>
  );
};

export default TextToASLPage;
