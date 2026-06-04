import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import CookieBanner from './components/CookieBanner/CookieBanner';
import Home from './pages/Home/Home';
import Seminare from './pages/Seminare/Seminare';
import Verhandlungsmodell from './pages/Verhandlungsmodell/Verhandlungsmodell';
import UeberUns from './pages/UeberUns/UeberUns';
import Kontakt from './pages/Kontakt/Kontakt';
import Datenschutz from './pages/Datenschutz/Datenschutz';
import Impressum from './pages/Impressum/Impressum';
import './styles/global.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/seminare" element={<Seminare />} />
            <Route path="/verhandlungsmodell" element={<Verhandlungsmodell />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/impressum" element={<Impressum />} />
          </Routes>
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </Router>
  );
}

export default App;
