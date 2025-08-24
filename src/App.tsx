import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Quests from './pages/Quests';
import Character from './pages/Character';
import Inventory from './pages/Inventory';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

const App: React.FC = () => {
  const [konamiCode, setKonamiCode] = useState<string>('');
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  
  const targetCode = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightKeyBKeyA';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newCode = konamiCode + e.code;
      
      if (newCode === targetCode) {
        setShowEasterEgg(true);
        setKonamiCode('');
      } else if (targetCode.startsWith(newCode)) {
        setKonamiCode(newCode);
      } else {
        setKonamiCode('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiCode, targetCode]);

  useEffect(() => {
    if (showEasterEgg) {
      const timer = setTimeout(() => setShowEasterEgg(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showEasterEgg]);

  return (
    <Router>
      <Layout>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quests" element={<Quests />} />
          <Route path="/character" element={<Character />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
        {/* Easter Egg */}
        {showEasterEgg && (
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 animate-fadeIn">
            <div className="leather rounded-lg p-8 text-center max-w-md">
              <h2 className="text-3xl font-cinzel font-bold magic-text mb-4">
                🎉 Secret Unlocked! 🎉
              </h2>
              <p className="text-neutral-300 mb-4">
                You discovered the hidden Konami Code! As a true gamer, you understand the magic of Easter eggs.
              </p>
              <p className="text-golden-400 text-sm">
                "The best code is not just functional, but also fun!"
              </p>
            </div>
          </div>
        )}
      </Layout>
    </Router>
  );
};

export default App;