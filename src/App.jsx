import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tools from './pages/Tools';
import ToolPage from './pages/ToolPage';
import InfoPage from './pages/InfoPage';

export default function App() {
  return <div className="app-shell">
    <Header />
    <main><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tools" element={<Tools />} />
      <Route path="/tools/:slug" element={<ToolPage />} />
      <Route path="/:page" element={<InfoPage />} />
      <Route path="*" element={<Home />} />
    </Routes></main>
    <Footer />
  </div>;
}