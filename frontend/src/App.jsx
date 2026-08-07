import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CameraProvider } from './context/CameraContext';
import { WordFormationProvider } from './context/WordFormationContext';
import { SpeechProvider } from './context/SpeechContext';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Modal from './components/common/Modal';
import PageTransition from './components/common/PageTransition';

import LandingPage from './pages/LandingPage';
import LiveDetectionPage from './pages/LiveDetectionPage';
import UploadDetectionPage from './pages/UploadDetectionPage';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutASLPage from './pages/AboutASLPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

// Phase 3 New Pages
import TextToASLPage from './pages/TextToASLPage';
import SpeechToASLPage from './pages/SpeechToASLPage';
import ASLLibraryPage from './pages/ASLLibraryPage';
import HistoryPage from './pages/HistoryPage';
import AnalyticsDashboard from './pages/AnalyticsDashboard';

export function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <AppProvider>
      <WordFormationProvider>
        <SpeechProvider>
          <CameraProvider>
            <Router>
              <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100 selection:bg-brand-500/30 selection:text-white mesh-gradient">
                <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />

                <div className="flex-1 pt-16">
                  <PageTransition>
                    <Routes>
                    {/* Existing Routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/live" element={<LiveDetectionPage />} />
                    <Route path="/upload" element={<UploadDetectionPage />} />
                    <Route path="/features" element={<FeaturesPage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/about" element={<AboutASLPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/settings" element={<SettingsPage />} />

                    {/* Phase 3 New Platform Routes */}
                    <Route path="/translator" element={<TextToASLPage />} />
                    <Route path="/speech" element={<SpeechToASLPage />} />
                    <Route path="/library" element={<ASLLibraryPage />} />
                    <Route path="/history" element={<HistoryPage />} />
                    <Route path="/analytics" element={<AnalyticsDashboard />} />

                    <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </PageTransition>
                </div>

                <Footer />

                {/* Quick Settings Modal */}
                <Modal
                  isOpen={isSettingsOpen}
                  onClose={() => setIsSettingsOpen(false)}
                  title="Quick System Settings"
                  maxWidth="max-w-3xl"
                >
                  <SettingsPage />
                </Modal>
              </div>
            </Router>
          </CameraProvider>
        </SpeechProvider>
      </WordFormationProvider>
    </AppProvider>
  );
}

export default App;
