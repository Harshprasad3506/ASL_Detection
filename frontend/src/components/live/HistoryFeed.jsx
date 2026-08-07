import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Download, Trash2, Star, Search, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import exportService from '../../services/exportService';
import Button from '../common/Button';

export const HistoryFeed = () => {
  const { history, favorites, toggleFavorite, clearHistory } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'favorites'

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.label.toLowerCase().includes(searchQuery.toLowerCase());
    const isFav = favorites.some((f) => f.id === item.id);
    if (filterMode === 'favorites') return matchesSearch && isFav;
    return matchesSearch;
  });

  const handleExportCSV = () => {
    exportService.exportToCSV(history);
  };

  const handleExportJSON = () => {
    exportService.exportToJSON(history);
  };

  return (
    <div className="w-full glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Prediction History</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
            {history.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" icon={Download} onClick={handleExportCSV}>
            CSV
          </Button>
          <Button variant="ghost" size="sm" icon={Download} onClick={handleExportJSON}>
            JSON
          </Button>
          {history.length > 0 && (
            <Button variant="ghost" size="sm" icon={Trash2} onClick={clearHistory} className="text-rose-400 hover:text-rose-300">
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search predictions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <button
          onClick={() => setFilterMode(filterMode === 'all' ? 'favorites' : 'all')}
          className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-colors ${
            filterMode === 'favorites'
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
          }`}
        >
          <Star className="w-3.5 h-3.5 fill-current" />
          Favs
        </button>
      </div>

      {/* History List Feed */}
      <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
        {filteredHistory.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No prediction logs found. Start the camera stream or upload an image to begin logging.
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {filteredHistory.map((item) => {
              const isFav = favorites.some((f) => f.id === item.id);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/60 transition-colors text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-300 border border-brand-500/30 flex items-center justify-center font-black text-lg uppercase font-sans">
                      {item.label}
                    </span>
                    <div>
                      <div className="font-semibold text-slate-200">{item.label}</div>
                      <div className="text-[10px] text-slate-500">
                        {item.timestamp} • <span className="text-emerald-400">{item.confidencePercentage}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleFavorite(item)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isFav ? 'text-amber-400 hover:text-amber-300' : 'text-slate-600 hover:text-slate-400'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default HistoryFeed;
