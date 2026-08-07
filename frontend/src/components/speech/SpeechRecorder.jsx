import React from 'react';
import { Mic, MicOff, RefreshCw, AlertCircle, Volume2, Globe } from 'lucide-react';
import { useSpeech } from '../../context/SpeechContext';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const SpeechRecorder = ({ onTranscriptChange }) => {
  const {
    isListening,
    transcript,
    interimTranscript,
    error,
    language,
    setLanguage,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeech();

  const handleToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="w-full glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Mic className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            Speech-to-Text Microphone Engine
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isListening ? 'success' : 'neutral'}>
            {isListening ? 'Microphone Active' : 'Standby'}
          </Badge>
        </div>
      </div>

      {/* Mic Record Button */}
      <div className="flex flex-col items-center justify-center p-8 bg-slate-950/80 rounded-2xl border border-slate-800 text-center space-y-4">
        <button
          onClick={handleToggle}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse shadow-rose-500/40 ring-4 ring-rose-500/30'
              : 'bg-brand-600 hover:bg-brand-500 text-white shadow-brand-500/30 hover:scale-105'
          }`}
        >
          {isListening ? <MicOff className="w-9 h-9" /> : <Mic className="w-9 h-9" />}
        </button>

        <div>
          <h4 className="text-base font-bold text-slate-100">
            {isListening ? 'Listening to speech...' : 'Click Microphone to Start'}
          </h4>
          <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">
            Speak clearly into your microphone to generate continuous text transcription.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl border border-rose-500/30">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Live Transcript Display Box */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-semibold uppercase tracking-wider">Recognized Text</span>
          {transcript && (
            <button
              onClick={resetTranscript}
              className="text-slate-500 hover:text-slate-300 flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>

        <div className="min-h-[72px] p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-sm font-medium text-slate-200">
          {transcript || interimTranscript ? (
            <span>
              {transcript} <span className="text-cyan-400 animate-pulse">{interimTranscript}</span>
            </span>
          ) : (
            <span className="text-slate-600 italic">Transcribed voice input will appear here...</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpeechRecorder;
