import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import Container from '../components/layout/Container';
import ASLSignCard from '../components/library/ASLSignCard';
import Modal from '../components/common/Modal';

export const ASLLibraryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalItem, setModalItem] = useState(null);

  // Generate ASL Asset List
  const alphabetList = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => ({
    label: letter,
    name: `Letter ${letter}`,
    category: 'Alphabet',
    svg: `/asl/${letter}.svg`,
  }));

  const digitsList = '0123456789'.split('').map((digit) => ({
    label: digit,
    name: `Digit ${digit}`,
    category: 'Digits',
    svg: `/asl/${digit}.svg`,
  }));

  const specialList = [
    { label: 'SPACE', name: 'Space Indicator', category: 'Special', svg: '/asl/space.svg' },
    { label: 'DEL', name: 'Delete Token', category: 'Special', svg: '/asl/del.svg' },
    { label: 'NOTHING', name: 'Background Noise', category: 'Special', svg: '/asl/fallback.svg' },
  ];

  const allAssets = [...alphabetList, ...digitsList, ...specialList];

  const categories = ['All', 'Alphabet', 'Digits', 'Special'];

  const filteredAssets = allAssets.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Container className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-100 font-sans flex items-center gap-3">
          <BookOpen className="w-7 h-7 text-indigo-400" />
          ASL Sign <span className="gradient-text">Asset Library</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Explore the full catalog of American Sign Language vector signs for letters A-Z, digits 0-9, and operational sign tokens.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-slate-800">
        {/* Category Tabs */}
        <div className="flex items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search sign by letter or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredAssets.map((item) => (
          <ASLSignCard key={item.label} item={item} onClick={(i) => setModalItem(i)} />
        ))}
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={!!modalItem}
        onClose={() => setModalItem(null)}
        title={`ASL Sign Detail: ${modalItem?.label || ''}`}
      >
        {modalItem && (
          <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
            <div className="w-48 h-48 rounded-2xl bg-slate-950 border border-slate-800 p-4 shadow-2xl">
              <img
                src={modalItem.svg}
                alt={`ASL ${modalItem.label}`}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/asl/fallback.svg';
                }}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-2xl font-black gradient-text font-sans uppercase">
                {modalItem.label}
              </h3>
              <p className="text-xs text-slate-400 mt-1">{modalItem.name}</p>
              <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-brand-300 font-mono">
                Category: {modalItem.category}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </Container>
  );
};

export default ASLLibraryPage;
