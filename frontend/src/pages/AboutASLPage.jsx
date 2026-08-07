import React from 'react';
import { Info, Sparkles, BookOpen, Heart } from 'lucide-react';
import Container from '../components/layout/Container';
import GlassCard from '../components/common/GlassCard';

export const AboutASLPage = () => {
  const aslAlphabetList = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
    'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
    'U', 'V', 'W', 'X', 'Y', 'Z', 'del', 'nothing', 'space'
  ];

  return (
    <Container className="space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 font-sans">
          About <span className="gradient-text">American Sign Language</span>
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          ASL is a rich, complex visual language expressed through hand gestures, facial expressions, and body posture used by millions across North America.
        </p>
      </div>

      {/* Alphabet Chart Grid */}
      <GlassCard className="p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-400" />
            <h3 className="text-lg font-bold text-slate-100">29 ASL Alphabet & Gesture Set</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Model Output Classes</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-3">
          {aslAlphabetList.map((sign) => (
            <div
              key={sign}
              className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center hover:border-brand-500/40 transition-colors"
            >
              <div className="text-2xl font-black gradient-text font-sans uppercase">{sign}</div>
              <div className="text-[10px] text-slate-500 font-mono mt-1">Class</div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Accessibility Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <GlassCard className="p-8 space-y-3">
          <Heart className="w-8 h-8 text-rose-400" />
          <h3 className="text-lg font-bold text-slate-100">Empowering Communication</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Our goal is to bridge the communication gap between hearing and Deaf communities through frictionless, zero-latency computer vision technology.
          </p>
        </GlassCard>

        <GlassCard className="p-8 space-y-3">
          <Sparkles className="w-8 h-8 text-cyan-400" />
          <h3 className="text-lg font-bold text-slate-100">Realtime Assistive AI</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            By deploying edge-optimized deep neural networks directly into web browsers, we enable accessible education and assistive tools globally.
          </p>
        </GlassCard>
      </div>
    </Container>
  );
};

export default AboutASLPage;
