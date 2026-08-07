import React from 'react';
import { Camera, Image as ImageIcon, Cpu, Sparkles, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import Container from '../components/layout/Container';
import GlassCard from '../components/common/GlassCard';

export const HowItWorksPage = () => {
  const pipelineSteps = [
    {
      step: '01',
      title: 'Frame Acquisition',
      desc: 'Webcam video stream captured at 640x480 resolution via HTML5 Canvas into compressed Base64 JPEG data payload.',
      icon: Camera,
    },
    {
      step: '02',
      title: 'OpenCV Preprocessing',
      desc: 'Image converted from BGR to RGB color space, resized to 64x64 tensor dimensions, and normalized float32 [0, 1].',
      icon: ImageIcon,
    },
    {
      step: '03',
      title: 'CNN Model Inference',
      desc: 'Deep Convolutional Neural Network predicts softmax probabilities across 29 ASL alphabet target classes.',
      icon: Cpu,
    },
    {
      step: '04',
      title: 'Temporal Debouncing',
      desc: 'Rolling queue majority vote smooths predictions across 5 consecutive frame windows to eliminate noise.',
      icon: Sparkles,
    },
    {
      step: '05',
      title: 'Speech Synthesis Output',
      desc: 'Web Speech Synthesis engine converts validated ASL sign letters into spoken audio feedback.',
      icon: MessageSquare,
    },
  ];

  return (
    <Container className="space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 font-sans">
          Technical <span className="gradient-text">Architecture Pipeline</span>
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          From photon to spoken word: How our end-to-end computer vision and neural network system operates.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto">
        {pipelineSteps.map((s, i) => {
          const Icon = s.icon;
          return (
            <GlassCard key={i} className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-black font-mono text-brand-400">{s.step}</span>
                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-300 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-base font-bold text-slate-100">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </Container>
  );
};

export default HowItWorksPage;
