import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reviews from './components/Review';
import Contact from './components/Contect';
import Footer from './components/';

export default function App() {
  return (
    <div className="bg-dark text-white">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
