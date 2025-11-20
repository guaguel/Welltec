import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?grayscale&blur=2" // Industrial vibe placeholder
          alt="Oil and Gas Industry"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-6">
            Soluciones de Alta Ingeniería para <span className="text-brand-accent">Coiled Tubing</span> y Snubbing
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
            Fabricación, alquiler y servicios de herramientas de fondo con estándares de calidad global. Líderes en eficiencia y rentabilidad mediante tecnología de punta.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#catalog"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-brand-accent hover:bg-brand-accentHover transition-all shadow-lg hover:shadow-orange-500/30"
            >
              Ver Catálogo de Herramientas
              <ChevronRight className="ml-2 -mr-1 h-5 w-5" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center px-8 py-4 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-brand-900 transition-all"
            >
              Conocer Más
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-20"></div>
    </section>
  );
};