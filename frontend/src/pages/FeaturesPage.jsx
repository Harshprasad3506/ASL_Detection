import React from 'react';
import { Sparkles, Camera, Cpu, MessageSquare, Zap, Shield, Layers, RefreshCw, BarChart2 } from 'lucide-react';
import Container from '../components/layout/Container';
import GlassCard from '../components/common/GlassCard';

export const FeaturesPage = () => {
  const featureList = [
    {
      title: 'Realtime Webcam Classification',
      desc: 'High-framerate video stream processing with OpenCV RGB color space normalization and zero cold-start delay.',
      icon: Camera,
    },
    {
      title: '29 ASL Alphabet Classes',
      desc: 'Recognizes full alphabet letters A to Z plus special operational tokens (Delete, Space, and Background noise).',
      icon: Sparkles,
    },
    {
      title: 'Temporal Prediction Debouncing',
      desc: 'Rolling queue majority voting over 5 consecutive frames prevents rapid flickering and false triggers.',
      icon: RefreshCw,
    },
    {
      title: 'Text-to-Speech Engine',
      desc: 'Integrated Web Speech Synthesis automatically speaks recognized sign letters with configurable rate and voice.',
      icon: MessageSquare,
    },
    {
      title: 'FastAPI Production Backend',
      desc: 'Thread-safe Python backend utilizing Uvicorn async workers, Pydantic validation, and Swagger OpenAPI docs.',
      icon: Cpu,
    },
    {
      title: 'History Logging & CSV/JSON Export',
      desc: 'Tracks session predictions with timestamp logs, favorite tagging, and export to CSV or JSON formats.',
      icon: BarChart2,
    },
  ];

  return (
    <Container className="space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 font-sans">
          Engineered for <span className="gradient-text">Speed & Precision</span>
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          Comprehensive feature matrix powering our American Sign Language AI recognition system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featureList.map((f, i) => {
          const Icon = f.icon;
          return (
            <GlassCard key={i} className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
            </GlassCard>
          );
        })}
      </div>
    </Container>
  );
};

export default FeaturesPage;
