import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Image as ImageIcon, X, Loader2, FileImage } from 'lucide-react';

export const Dropzone = ({ onFileSelected, isLoading = false }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => { e.preventDefault(); setIsDragOver(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragOver(false); };

  const processFile = (file) => {
    if (!file?.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onFileSelected(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const clearPreview = (e) => {
    e.stopPropagation();
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !preview && fileInputRef.current?.click()}
      className={`relative w-full rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden cursor-pointer ${
        isDragOver
          ? 'border-brand-400 bg-brand-500/10 scale-[1.01] shadow-xl shadow-brand-500/20'
          : preview
          ? 'border-slate-700/60 cursor-default'
          : 'border-slate-700/60 hover:border-brand-500/50 hover:bg-slate-900/30'
      }`}
    >
      <input type="file" ref={fileInputRef} onChange={handleChange} accept="image/*" className="hidden" />

      <AnimatePresence mode="wait">
        {preview ? (
          /* Preview state */
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative aspect-video w-full"
          >
            <img src={preview} alt="Preview" className="w-full h-full object-contain bg-slate-950" />
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/70 backdrop-blur-sm">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-brand-500/20" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-brand-400 animate-spin" />
                </div>
                <span className="text-sm font-bold text-slate-200">Running AI Inference…</span>
                <span className="text-xs text-slate-400">CNN model processing your image</span>
              </div>
            )}
            {!isLoading && (
              <button
                onClick={clearPreview}
                className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-slate-300 hover:text-white hover:border-rose-500/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        ) : (
          /* Upload CTA state */
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center gap-5 p-12 sm:p-16"
          >
            <motion.div
              animate={isDragOver ? { scale: 1.15 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-600/20 to-cyan-500/20 border border-brand-500/25 flex items-center justify-center shadow-xl">
                <UploadCloud className={`w-9 h-9 ${isDragOver ? 'text-brand-300' : 'text-brand-400'}`} />
              </div>
              {isDragOver && (
                <motion.div
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                  className="absolute inset-0 rounded-3xl border-2 border-brand-400/50"
                />
              )}
            </motion.div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-bold text-slate-100">
                {isDragOver ? 'Drop to Upload' : 'Drag & Drop ASL Image'}
              </h3>
              <p className="text-sm text-slate-400">
                Supports JPG, PNG, WEBP up to 10 MB &nbsp;•&nbsp; Instant AI classification
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-800" />
              <span className="text-xs text-slate-500">or</span>
              <div className="flex-1 h-px bg-slate-800" />
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-500 transition-colors shadow-lg shadow-brand-600/25"
            >
              <FileImage className="w-4 h-4" />
              Browse Files
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropzone;
