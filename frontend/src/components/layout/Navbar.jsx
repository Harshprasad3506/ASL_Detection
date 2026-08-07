import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Upload, Sparkles, Info, Settings,
  Sun, Moon, Eye, Menu, X, Activity, Type,
  Mic, BookOpen, History, BarChart2, Github, ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export const Navbar = ({ onOpenSettings }) => {
  const { theme, setTheme, backendStatus } = useApp();
  const location = useLocation();
  const scrollY = useScrollPosition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolled = scrollY > 16;

  const primaryLinks = [
    { name: 'Live Camera', path: '/live',       icon: Camera,   accent: true },
    { name: 'Upload',      path: '/upload',      icon: Upload },
    { name: 'Translator',  path: '/translator',  icon: Type },
    { name: 'Speech→ASL',  path: '/speech',      icon: Mic },
    { name: 'Library',     path: '/library',     icon: BookOpen },
    { name: 'History',     path: '/history',     icon: History },
    { name: 'Analytics',   path: '/analytics',   icon: BarChart2 },
    { name: 'About',       path: '/about',       icon: Info },
  ];

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('high-contrast');
    else setTheme('dark');
  };

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Eye;
  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-2xl border-b border-slate-800/80 shadow-lg shadow-slate-950/30'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-9 h-9">
              <div className="w-full h-full rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-500 p-px">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="text-lg leading-none">🤟</span>
                </div>
              </div>
              {backendStatus.isOnline && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight">
                Sign<span className="gradient-text">AI</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-brand-500/15 border border-brand-500/25 text-[10px] font-bold text-brand-300">
                PRO
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {primaryLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-xl text-[11px] xl:text-xs font-medium transition-all duration-200 ${
                    active
                      ? 'text-white'
                      : link.accent
                      ? 'text-brand-300 hover:text-white bg-brand-500/10 border border-brand-500/20 hover:bg-brand-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-slate-800/80 border border-slate-700/60 rounded-xl -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-brand-400' : ''}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* API Status Dot */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-[11px] font-medium"
              title={`Backend: ${backendStatus.isOnline ? 'Online' : 'Offline'}`}
            >
              <Activity className={`w-3 h-3 ${backendStatus.isOnline ? 'text-emerald-400' : 'text-rose-400'}`} />
              <span className={backendStatus.isOnline ? 'text-emerald-400' : 'text-rose-400'}>
                {backendStatus.isOnline ? 'API Live' : 'Offline'}
              </span>
            </div>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 text-slate-400 hover:text-white transition-all"
              title="GitHub Repository"
            >
              <Github className="w-4 h-4" />
            </a>

            {/* Docs */}
            <a
              href="http://localhost:8000/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 text-slate-400 hover:text-white text-[11px] font-medium transition-all"
              title="API Documentation"
            >
              <ExternalLink className="w-3 h-3" />
              API Docs
            </a>

            {/* Theme Toggle */}
            <button
              onClick={cycleTheme}
              title="Cycle theme"
              className="p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 text-slate-400 hover:text-white transition-all"
            >
              <ThemeIcon className="w-4 h-4" />
            </button>

            {/* Settings */}
            <button
              onClick={onOpenSettings}
              title="Settings"
              className="p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 text-slate-400 hover:text-white transition-all"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 text-slate-300 transition-all"
            >
              <motion.div animate={{ rotate: mobileMenuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {primaryLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-brand-500/15 text-white border border-brand-500/25'
                        : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'text-brand-400' : 'text-slate-500'}`} />
                    {link.name}
                  </Link>
                );
              })}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-800/60 mt-2">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium">
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a href="http://localhost:8000/docs" target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium">
                  <ExternalLink className="w-4 h-4" /> API Docs
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
