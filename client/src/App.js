import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './components/pages/Home';
import CultureLibrary from './components/pages/CultureLibrary';
import MerchantMap from './components/pages/MerchantMap';
import Checkpoint from './components/pages/Checkpoint';
import TravelPlanning from './components/pages/TravelPlanning';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/culture" element={<CultureLibrary />} />
            <Route path="/merchants" element={<MerchantMap />} />
            <Route path="/checkpoints" element={<Checkpoint />} />
            <Route path="/planner" element={<TravelPlanning />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;