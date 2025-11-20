import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Catalog } from './components/Catalog';
import { Services } from './components/Services';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased bg-white">
      <Navbar />
      <Hero />
      <About />
      <Catalog />
      <Services />
      <Footer />
    </div>
  );
};

export default App;