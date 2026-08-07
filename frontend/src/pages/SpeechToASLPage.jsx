import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Radio, ChevronRight } from 'lucide-react';
import Container from '../components/layout/Container';
import SpeechRecorder from '../components/speech/SpeechRecorder';
import TextToASLAnimator from '../components/translator/TextToASLAnimator';
import { useSpeech } from '../context/SpeechContext';

export const SpeechToASLPage = () => {
  const { transcript, isListening } = useSpeech();
  const displayText = transcript?.trim().toUpperCase() || '';

  return (
    <Container className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-3">
          <Mic className="w-3.5 h-3.5 text-emerald-400" />
          Speech → ASL Pipeline
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-100">
          Voice to <span className="gradient-text-emerald">ASL</span>
        </h1>
        <p className="text-sm text-slate-400">
          Speak naturally. Your speech is transcribed in real-time and immediately animated as ASL fingerspelling.
        </p>
      </div>

      {/* Pipeline banner */}
      <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 glass-card rounded-2xl p-4 border border-slate-800/60">
        {['Microphone', 'Web Speech API', 'Transcription', 'ASL Animator'].map((step, i) => (
          <React.Fragment key={i}>
            <span className={`px-3 py-1 rounded-xl border ${
              i === 0 ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300' :
              i === 3 ? 'bg-brand-500/10 border-brand-500/25 text-brand-300' :
                        'bg-slate-900 border-slate-700/60 text-slate-400'
            }`}>{step}</span>
            {i < 3 && <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
          </React.Fragment>
        ))}
      </div>

      {/* Two-panel layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Recorder */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <Radio className={`w-4 h-4 ${isListening ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
            Voice Input
          </h2>
          <SpeechRecorder />
          {displayText && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-sm font-mono text-slate-200 min-h-[80px] leading-relaxed tracking-wider"
            >
              {displayText}
            </motion.div>
          )}
        </div>

        {/* Right: Animator */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <span className="w-4 h-4 text-brand-400 text-base">🤟</span>
            ASL Animation
          </h2>
          <TextToASLAnimator text={displayText} speed={1.0} autoPlay />
        </div>
      </div>
    </Container>
  );
};

export default SpeechToASLPage;
