import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Download, Trash2, Star, Search, Clock } from 'lucide-react';
import Container from '../components/layout/Container';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { useApp } from '../context/AppContext';
import exportService from '../services/exportService';

export const HistoryPage = () => {
  const { history, favorites, toggleFavorite, deleteHistoryItem, clearHistory } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'favorites' | 'camera' | 'upload'
  const [sortBy, setSortBy] = useState('latest'); // 'latest' | 'confidence'

  const filteredHistory = history
    .filter((item) => {
      const matchesSearch = item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (item.source && item.source.toLowerCase().includes(searchQuery.toLowerCase()));
      const isFav = favorites.some((f) => f.id === item.id);

      if (filterMode === 'favorites') return matchesSearch && isFav;
      if (filterMode === 'camera') return matchesSearch && item.source?.includes('Camera');
      if (filterMode === 'upload') return matchesSearch && item.source?.includes('Image');

      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'confidence') return (b.confidence || 0) - (a.confidence || 0);
      return (b.id || 0) - (a.id || 0);
    });

  const handleExportCSV = () => {
    exportService.exportToCSV(history);
  };

  const handleExportJSON = () => {
    exportService.exportToJSON(history);
  };

  const handleExportPDF = () => {
    exportService.exportToPDF(history);
  };

  return (
    <Container className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 font-sans flex items-center gap-3">
            <History className="w-7 h-7 text-cyan-400" />
            Prediction <span className="gradient-text">Logs & History</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete historical audit trail of all ASL predictions across live camera streams and uploaded image files.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={Download} onClick={handleExportCSV} disabled={history.length === 0}>
            CSV
          </Button>
          <Button variant="secondary" size="sm" icon={Download} onClick={handleExportJSON} disabled={history.length === 0}>
            JSON
          </Button>
          <Button variant="secondary" size="sm" icon={Download} onClick={handleExportPDF} disabled={history.length === 0}>
            Report
          </Button>
          {history.length > 0 && (
            <Button variant="ghost" size="sm" icon={Trash2} onClick={clearHistory} className="text-rose-400 hover:text-rose-300">
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <GlassCard className="p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search history by letter or source..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>

          {/* Filter Mode Buttons */}
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All Logs' },
              { id: 'favorites', label: 'Favorites' },
              { id: 'camera', label: 'Live Stream' },
              { id: 'upload', label: 'Uploads' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  filterMode === f.id
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="latest">Sort by Latest</option>
            <option value="confidence">Sort by Highest Confidence</option>
          </select>
        </div>
      </GlassCard>

      {/* History Grid Table */}
      <GlassCard className="p-6">
        {filteredHistory.length === 0 ? (
          <div className="py-16 text-center text-xs text-slate-500 space-y-2">
            <History className="w-8 h-8 mx-auto text-slate-600 mb-2" />
            <div>No matching prediction history records found.</div>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {filteredHistory.map((item) => {
              const isFav = favorites.some((f) => f.id === item.id);
              return (
                <div
                  key={item.id}
                  className="py-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-900/40 px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-brand-500/20 text-brand-300 border border-brand-500/30 flex items-center justify-center font-black text-2xl uppercase font-sans shadow-inner">
                      {item.label}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-slate-100 uppercase font-sans">
                          Sign: {item.label}
                        </h4>
                        <Badge variant="success">{item.confidencePercentage}</Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1 font-mono">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-500" /> {item.timestamp}
                        </span>
                        <span>•</span>
                        <span className="text-slate-400">{item.source}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleFavorite(item)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isFav
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>

                    <button
                      onClick={() => deleteHistoryItem(item.id)}
                      className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>
    </Container>
  );
};

export default HistoryPage;
