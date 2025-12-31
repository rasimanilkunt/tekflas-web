import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery'; // Yeni
import Reviews from './components/Reviews'; // Yeni
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Gallery /> {/* Fotoğraflar */}
      <Reviews /> {/* Yorumlar */}
      <Footer />
    </div>
  );
}

export default App;