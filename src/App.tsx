import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Seminare from './pages/Seminare/Seminare';
import Verhandlungsmodell from './pages/Verhandlungsmodell/Verhandlungsmodell';
import UeberUns from './pages/UeberUns/UeberUns';
import Kontakt from './pages/Kontakt/Kontakt';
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
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
