import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import LocationDetail from './pages/LocationDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>Virtual Music Community Space</h1>  {/* Customize title */}
        </header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/location/:id" element={<LocationDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;