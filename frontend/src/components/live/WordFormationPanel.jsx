import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Type, Delete, Copy, Download, Trash2, Volume2, Sparkles, Check } from 'lucide-react';
import { useWordFormation } from '../../context/WordFormationContext';
import speechService from '../../services/speechService';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const WordFormationPanel = () => {
  const {
    currentLetter,
    currentWord,
    wordHistory,
    fullSentence,
    completeCurrentWord,
    backspace,
    clearCurrentWord,
    clearAllHistory,
    copyToClipboard,
    downloadTextFile,
  } = useWordFormation();

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSpeakSentence = () => {
    if (fullSentence) {
      speechService.speakSentence(fullSentence);
    }
  };

  return (
    <div className="w-full glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Type className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            Intelligent Word & Sentence Formation
          </h3>
        </div>
        <Badge variant="info">
          Auto-Pause Buffer
        </Badge>
      </div>

      {/* Main Display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Current Letter Box */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-center flex flex-col items-center justify-center min-h-[100px]">
          <span className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-semibold">
            Current Letter
          </span>
          <span className="text-4xl font-black gradient-text font-sans uppercase">
            {currentLetter || '—'}
          </span>
        </div>

        {/* Current Word Box */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-center flex flex-col items-center justify-center min-h-[100px] md:col-span-2">
          <span className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-semibold">
            Active Word Buffer
          </span>
          <span className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-sans tracking-wide">
            {currentWord || <span className="text-slate-600 italic text-lg">Forming word...</span>}
          </span>
        </div>
      </div>

      {/* Complete Translated Sentence Output Box */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Translated Sentence Output
          </span>
          <span className="font-mono text-slate-500">{wordHistory.length} words</span>
        </div>

        <div className="text-base sm:text-lg font-bold text-slate-100 min-h-[48px] flex items-center px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800">
          {fullSentence ? (
            <span>{fullSentence}</span>
          ) : (
            <span className="text-slate-600 text-sm italic">
              Signs detected will build words here automatically...
            </span>
          )}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={Delete} onClick={backspace} disabled={!currentWord}>
            Backspace
          </Button>
          <Button variant="secondary" size="sm" icon={Trash2} onClick={clearCurrentWord} disabled={!currentWord}>
            Clear Word
          </Button>
          <Button variant="ghost" size="sm" onClick={clearAllHistory} disabled={!fullSentence} className="text-rose-400 hover:text-rose-300">
            Reset All
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={Volume2} onClick={handleSpeakSentence} disabled={!fullSentence}>
            Speak All
          </Button>
          <Button variant="secondary" size="sm" icon={copied ? Check : Copy} onClick={handleCopy} disabled={!fullSentence}>
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button variant="primary" size="sm" icon={Download} onClick={downloadTextFile} disabled={!fullSentence}>
            Download Text
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WordFormationPanel;
