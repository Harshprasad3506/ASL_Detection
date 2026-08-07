import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Shield, Cpu, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl mt-20 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🤟</span>
              <span className="text-xl font-bold text-slate-100 font-sans">
                Sign<span className="gradient-text">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enterprise-grade real-time American Sign Language recognition engine powered by TensorFlow CNNs, OpenCV, and FastAPI.
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" /> 29 ASL Alphabet Classes Supported
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 mb-3 uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/live" className="hover:text-brand-300 transition-colors">Live Camera Detection</Link></li>
              <li><Link to="/upload" className="hover:text-brand-300 transition-colors">Image Upload Classifier</Link></li>
              <li><Link to="/features" className="hover:text-brand-300 transition-colors">AI Capabilities</Link></li>
              <li><Link to="/how-it-works" className="hover:text-brand-300 transition-colors">Architecture Pipeline</Link></li>
            </ul>
          </div>

          {/* Col 3: Resources & About */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 mb-3 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-brand-300 transition-colors">About ASL Alphabet</Link></li>
              <li><Link to="/team" className="hover:text-brand-300 transition-colors">Engineering Team</Link></li>
              <li><Link to="/contact" className="hover:text-brand-300 transition-colors">Contact Support</Link></li>
              <li><a href="http://localhost:8000/docs" target="_blank" rel="noreferrer" className="hover:text-brand-300 transition-colors">FastAPI Swagger Docs</a></li>
            </ul>
          </div>

          {/* Col 4: Engine Tech */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 mb-3 uppercase tracking-wider">Engine Stack</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {['FastAPI', 'TensorFlow 2.12', 'OpenCV', 'React 18', 'TailwindCSS', 'Framer Motion'].map(tech => (
                <span key={tech} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} SignAI Detection Systems. Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline mx-0.5" />
            <span>for Accessibility.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Cpu className="w-3.5 h-3.5" /> FastAPI Backend Connected
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
