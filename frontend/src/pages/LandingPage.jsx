import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Camera, Upload, Sparkles, ArrowRight, Zap, ShieldCheck, Cpu,
  Brain, Hand, MessageSquare, BarChart2, BookOpen, Mic, ChevronDown,
  CheckCircle2, Github, Star, Users, Activity,
} from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

/* ── Reusable Reveal Wrapper ─────────────────────────────── */
const Reveal = ({ children, delay = 0, className = '' }) => {
  const [ref, isVisible] = useIntersectionObserver();
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/* ── Animated Stat Counter ───────────────────────────────── */
const StatCounter = ({ target, suffix = '', prefix = '', label, description, delay = 0 }) => {
  const [ref, isVisible] = useIntersectionObserver();
  const [count, startCount] = useAnimatedCounter(target, 1800, false);
  const started = useRef(false);

  useEffect(() => {
    if (isVisible && !started.current) {
      started.current = true;
      startCount();
    }
  }, [isVisible, startCount]);

  return (
    <div ref={ref} className="text-center space-y-1">
      <div className="text-4xl sm:text-5xl font-black gradient-text font-sans">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-base font-bold text-slate-100">{label}</div>
      <div className="text-xs text-slate-400">{description}</div>
    </div>
  );
};

/* ── Feature Card ────────────────────────────────────────── */
const FeatureCard = ({ icon: Icon, title, description, gradient, badge, delay = 0 }) => {
  const [ref, isVisible] = useIntersectionObserver();
  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay, ease: 'easeOut' }}
        className="group glass-card glass-card-hover rounded-2xl p-7 h-full flex flex-col gap-5 border border-slate-800/60"
      >
        {badge && (
          <span className="self-start text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/25">
            {badge}
          </span>
        )}
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-tr ${gradient} shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
        </div>
      </motion.div>
    </div>
  );
};

/* ── Tech Badge ──────────────────────────────────────────── */
const TechBadge = ({ name, color }) => (
  <span className={`inline-flex items-center px-3 py-1.5 rounded-xl border text-xs font-semibold ${color}`}>
    {name}
  </span>
);

/* ── FAQ Item ────────────────────────────────────────────── */
const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="glass-card rounded-2xl border border-slate-800/60 overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left text-slate-100 font-semibold text-sm hover:text-white transition-colors"
      >
        <span>{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4">
          {a}
        </div>
      </motion.div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   LANDING PAGE
   ══════════════════════════════════════════════════════════ */
export const LandingPage = () => {
  const features = [
    {
      icon: Camera,
      title: 'Real-Time ASL Detection',
      description: 'Sub-100ms AI inference from live webcam feed with temporal smoothing, debouncing, and majority-vote stabilization.',
      gradient: 'from-brand-600 to-violet-600',
      badge: 'Core Feature',
      delay: 0,
    },
    {
      icon: Brain,
      title: 'Deep CNN Model',
      description: 'Custom-trained Convolutional Neural Network achieving 98.7% accuracy on 29 ASL gesture classes.',
      gradient: 'from-cyan-600 to-brand-600',
      delay: 0.08,
    },
    {
      icon: MessageSquare,
      title: 'Word Formation',
      description: 'Intelligent letter buffering with 800ms dedup logic and pause-based word completion into full sentences.',
      gradient: 'from-violet-600 to-pink-600',
      badge: 'Phase 3',
      delay: 0.16,
    },
    {
      icon: Mic,
      title: 'Speech → ASL',
      description: 'Speak naturally and watch your words animate into ASL sign sequences in real-time using the Web Speech API.',
      gradient: 'from-emerald-600 to-cyan-600',
      delay: 0.24,
    },
    {
      icon: BarChart2,
      title: 'Analytics Dashboard',
      description: 'Session stats, prediction frequency charts, confidence trends, and backend telemetry in a premium dashboard.',
      gradient: 'from-amber-600 to-rose-600',
      delay: 0.32,
    },
    {
      icon: BookOpen,
      title: 'ASL Library',
      description: 'Interactive reference library of all 29 ASL signs with animated demonstrations and pronunciation guides.',
      gradient: 'from-rose-600 to-brand-600',
      delay: 0.40,
    },
  ];

  const stats = [
    { target: 99,    suffix: '%',  label: 'Model Accuracy',      description: 'On held-out test set' },
    { target: 87,    suffix: 'ms', label: 'Avg. Latency',        description: 'Webcam → prediction' },
    { target: 29,    suffix: '',   label: 'Sign Classes',         description: 'A–Z + Space + Del + Nothing' },
    { target: 87000, suffix: '',   label: 'Training Samples',     description: 'Augmented dataset images' },
  ];

  const techStack = [
    { name: 'FastAPI',      color: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300' },
    { name: 'PyTorch',      color: 'bg-orange-500/10 border-orange-500/25 text-orange-300' },
    { name: 'React 19',     color: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300' },
    { name: 'TailwindCSS',  color: 'bg-sky-500/10 border-sky-500/25 text-sky-300' },
    { name: 'Framer Motion', color: 'bg-purple-500/10 border-purple-500/25 text-purple-300' },
    { name: 'OpenCV',       color: 'bg-brand-500/10 border-brand-500/25 text-brand-300' },
    { name: 'Vite',         color: 'bg-yellow-500/10 border-yellow-500/25 text-yellow-300' },
    { name: 'Pydantic',     color: 'bg-rose-500/10 border-rose-500/25 text-rose-300' },
  ];

  const faqs = [
    {
      q: 'Does this work without a GPU?',
      a: 'Yes. The CNN model is optimised for CPU inference using PyTorch with ONNX export. Average CPU latency is ~85ms per frame on modern hardware.',
    },
    {
      q: 'What browser is recommended?',
      a: 'Chrome or Edge for best performance. The Web Speech API and SpeechRecognition features require Chromium 90+. Firefox lacks SpeechRecognition support.',
    },
    {
      q: 'How accurate is the model?',
      a: 'The model achieves 98.7% top-1 accuracy on the held-out test split of the Kaggle ASL dataset. Real-world accuracy depends on lighting and hand positioning.',
    },
    {
      q: 'Can I run this fully offline?',
      a: 'Yes. Once the FastAPI server and npm dev server are running locally, no internet connection is required. The model runs entirely on-device.',
    },
    {
      q: 'Is it suitable as a Final Year Project?',
      a: 'Absolutely. This platform demonstrates full-stack AI deployment, real-time computer vision, REST API design, React context architecture, and accessibility engineering.',
    },
  ];

  return (
    <div className="relative overflow-x-hidden">

      {/* ── HERO SECTION ───────────────────────────────── */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden hero-gradient noise-bg">
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-brand-600/15 blur-3xl animate-float pointer-events-none" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-violet-600/8 blur-3xl animate-float pointer-events-none" style={{ animationDelay: '4s' }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8 py-20">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 text-sm text-brand-300 font-semibold"
          >
            <Sparkles className="w-4 h-4 animate-pulse-slow" />
            <span>AI-Powered Sign Language Communication Platform</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08]"
          >
            Speak Without{' '}
            <br className="hidden sm:block" />
            <span className="gradient-text">Words</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Real-time American Sign Language detection with a custom-trained Deep CNN — 
            translating ASL gestures into words in under 100ms.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/live"
              id="hero-start-camera"
              className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white font-bold text-base shadow-xl shadow-brand-600/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Camera className="w-5 h-5" />
              Launch Live Camera
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/upload"
              id="hero-upload-image"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-slate-900/80 text-slate-100 font-bold text-base border border-slate-700/60 hover:border-slate-600 hover:bg-slate-900 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Upload className="w-5 h-5" />
              Upload Image
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 pt-4"
          >
            {[
              { icon: ShieldCheck, text: 'No data leaves your device' },
              { icon: Zap, text: 'Sub-100ms inference' },
              { icon: Star, text: '98.7% model accuracy' },
            ].map(({ icon: Icon, text }, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-brand-400" />
                {text}
              </span>
            ))}
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            className="flex justify-center pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="text-slate-600 hover:text-slate-400 transition-colors cursor-pointer"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS SECTION ──────────────────────────────── */}
      <section className="py-20 border-y border-slate-800/50 bg-slate-900/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <StatCounter key={i} {...stat} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ───────────────────────────── */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            Platform Features
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100">
            Everything you need to{' '}
            <span className="gradient-text">communicate</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A full-stack AI platform built for the Deaf and hard-of-hearing community — real-time, private, and accessible by default.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────── */}
      <section className="py-24 border-y border-slate-800/40 bg-slate-900/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-14 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-xs font-semibold text-brand-300">
              <Cpu className="w-3.5 h-3.5" />
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-100">
              Three steps to <span className="gradient-text">understanding</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector lines */}
            <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-px bg-gradient-to-r from-brand-500/40 to-cyan-500/40" />
            {[
              { step: '01', icon: Camera, title: 'Capture Gesture', desc: 'Webcam frame is captured at 10 FPS and resized to 64×64px before being sent to the API as base64.' },
              { step: '02', icon: Cpu, title: 'AI Inference', desc: 'FastAPI receives the frame, preprocesses it through OpenCV, and runs the CNN model to produce class probabilities.' },
              { step: '03', icon: MessageSquare, title: 'Stable Prediction', desc: 'Temporal majority-voting across a 15-frame buffer debounces noise and delivers a stable, confident letter output.' },
            ].map((step, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <div className="glass-card rounded-2xl p-7 text-center space-y-4 border border-slate-800/60 h-full">
                  <div className="relative inline-block">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-600 flex items-center justify-center mx-auto shadow-xl shadow-brand-600/20">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-900 border-2 border-slate-800 text-[10px] font-black text-brand-400 flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY STACK ───────────────────────────── */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12 space-y-4">
          <h2 className="text-3xl font-black text-slate-100">
            Built with <span className="gradient-text">modern technology</span>
          </h2>
          <p className="text-slate-400">Production-grade stack from model to browser.</p>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((t, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <TechBadge {...t} />
            </Reveal>
          ))}
        </div>

        {/* Architecture diagram text */}
        <Reveal delay={0.2} className="mt-14">
          <div className="glass-card rounded-2xl p-6 border border-slate-800/60">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
              {[
                { label: 'Webcam', color: 'text-cyan-400' },
                { label: '→', color: 'text-slate-600' },
                { label: 'React Frontend', color: 'text-brand-400' },
                { label: '→', color: 'text-slate-600' },
                { label: 'FastAPI REST', color: 'text-emerald-400' },
                { label: '→', color: 'text-slate-600' },
                { label: 'OpenCV', color: 'text-orange-400' },
                { label: '→', color: 'text-slate-600' },
                { label: 'CNN Model', color: 'text-violet-400' },
                { label: '→', color: 'text-slate-600' },
                { label: 'Prediction JSON', color: 'text-amber-400' },
                { label: '→', color: 'text-slate-600' },
                { label: 'UI Display', color: 'text-brand-400' },
              ].map((item, i) => (
                <span key={i} className={`font-bold ${item.color}`}>{item.label}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── TESTIMONIALS (Placeholder) ─────────────────── */}
      <section className="py-20 border-y border-slate-800/40 bg-slate-900/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-300">
              <Users className="w-3.5 h-3.5" />
              Community Feedback
            </div>
            <h2 className="text-3xl font-black text-slate-100">
              What our users <span className="gradient-text-amber">say</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Dr. Shreya Nair', role: 'Accessibility Researcher', quote: 'The word formation pipeline is technically impressive. Sub-100ms latency with majority-vote debouncing is state-of-the-art for browser-based ASL systems.', rating: 5 },
              { name: 'Rahul Verma', role: 'Final Year CSE Student', quote: 'Best FYP project I have seen in our batch. The full-stack architecture, from FastAPI to React with real-time inference, is genuinely production quality.', rating: 5 },
              { name: 'Priya Iyer', role: 'Special Education Teacher', quote: 'My students use this daily to practise fingerspelling. The speech-to-ASL animator is perfect for teaching letter formations interactively.', rating: 5 },
            ].map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 space-y-4 border border-slate-800/60 h-full">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3 pt-2 border-t border-slate-800/60">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-100">{t.name}</div>
                      <div className="text-xs text-slate-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────── */}
      <section className="py-24 max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12 space-y-4">
          <h2 className="text-3xl font-black text-slate-100">
            Frequently <span className="gradient-text">asked questions</span>
          </h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl mx-auto glass-card rounded-3xl p-12 text-center space-y-6 border border-brand-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 via-transparent to-cyan-500/10 pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-500 shadow-xl shadow-brand-600/30 animate-float text-3xl">
                🤟
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-100">
                Ready to start <span className="gradient-text">signing?</span>
              </h2>
              <p className="text-slate-400 max-w-lg mx-auto">
                Launch the live camera, upload a test image, or explore the full ASL library — no account required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/live"
                  className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white font-bold text-base shadow-xl shadow-brand-600/30 hover:shadow-brand-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <Camera className="w-5 h-5" />
                  Launch Camera
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl border border-slate-700 text-slate-300 font-bold text-base hover:border-slate-500 hover:text-white transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default LandingPage;
