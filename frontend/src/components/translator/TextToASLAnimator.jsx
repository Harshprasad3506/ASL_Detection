import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, SkipBack, Maximize2, Sliders, Sparkles } from 'lucide-react';
import ASLLetterCard from './ASLLetterCard';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const TextToASLAnimator = ({ text = '' }) => {
  // Convert input text to list of valid characters
  const letters = text
    .toUpperCase()
    .split('')
    .filter((c) => /[A-Z0-9 ]/.test(c));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1.0); // 1.0 = 1000ms per letter

  const timerRef = useRef(null);
  const containerRef = useRef(null);

  // Reset index when text changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [text]);

  // Animation playback loop
  useEffect(() => {
    if (isPlaying && letters.length > 0) {
      const intervalMs = Math.max(200, 1000 / speed);
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= letters.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, intervalMs);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, letters.length, speed]);

  const handlePlayPause = () => {
    if (letters.length === 0) return;
    if (currentIndex >= letters.length - 1) {
      setCurrentIndex(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReplay = () => {
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const handleNext = () => {
    if (currentIndex < letters.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  const activeChar = letters[currentIndex] || '';

  return (
    <div ref={containerRef} className="w-full glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-400" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            ASL Sign Sequence Player
          </h3>
        </div>
        <Badge variant={isPlaying ? 'success' : 'neutral'}>
          {isPlaying ? 'Playing Animation' : 'Paused'}
        </Badge>
      </div>

      {/* Main Animation Stage */}
      <div className="relative w-full py-10 bg-slate-950/90 rounded-2xl border border-slate-800 flex flex-col items-center justify-center min-h-[260px] overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 via-indigo-500/10 to-cyan-400/10 blur-xl pointer-events-none" />

        {letters.length === 0 ? (
          <div className="text-center text-slate-500 text-xs py-8">
            Enter text above to generate animated ASL sign language sequence.
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentIndex}-${activeChar}`}
                initial={{ scale: 0.7, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.7, opacity: 0, y: -10 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              >
                <ASLLetterCard char={activeChar} isActive={true} />
              </motion.div>
            </AnimatePresence>

            <div className="text-xs text-slate-400 font-mono">
              Sign {currentIndex + 1} of {letters.length}
            </div>
          </div>
        )}
      </div>

      {/* Letter Progress Strip */}
      {letters.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 px-1">
          {letters.map((char, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentIndex(i);
                setIsPlaying(false);
              }}
              className={`w-9 h-9 rounded-xl text-xs font-bold font-sans uppercase flex items-center justify-center shrink-0 border transition-all ${
                i === currentIndex
                  ? 'bg-brand-500 text-white border-brand-400 scale-110 shadow-lg shadow-brand-500/30'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
              }`}
            >
              {char === ' ' ? '␣' : char}
            </button>
          ))}
        </div>
      )}

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={SkipBack} onClick={handlePrev} disabled={currentIndex === 0}>
            Prev
          </Button>
          <Button variant="primary" size="sm" icon={isPlaying ? Pause : Play} onClick={handlePlayPause} disabled={letters.length === 0}>
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="secondary" size="sm" icon={SkipForward} onClick={handleNext} disabled={currentIndex >= letters.length - 1}>
            Next
          </Button>
          <Button variant="ghost" size="sm" icon={RotateCcw} onClick={handleReplay} disabled={letters.length === 0}>
            Replay
          </Button>
        </div>

        {/* Speed Slider & Fullscreen */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-slate-500" />
            <span className="text-slate-400">Speed:</span>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.25"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24 accent-brand-500 bg-slate-800 rounded-lg"
            />
            <span className="font-mono text-brand-400 font-bold">{speed}x</span>
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Fullscreen Mode"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextToASLAnimator;
