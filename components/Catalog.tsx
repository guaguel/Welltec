import React, { useState } from 'react';
import { CATALOG_DATA } from '../constants';
import { CatalogCategory, CatalogItem } from '../types';
import { Download, ArrowRight } from 'lucide-react';

export const Catalog: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(CATALOG_DATA[0].id);

  const activeCategory = CATALOG_DATA.find(c => c.id === activeTab) || CATALOG_DATA[0];

  return (
    <section id="catalog" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-brand-accent font-bold tracking-wide uppercase mb-2">Nuestras Soluciones</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-900">
            Catálogo de Herramientas
          </h3>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore nuestra gama completa de herramientas diseñadas para optimizar el rendimiento en pozo.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden sticky top-24">
              {CATALOG_DATA.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`w-full text-left px-6 py-4 border-b border-gray-100 last:border-0 transition-all hover:bg-gray-50 flex justify-between items-center ${
                    activeTab === category.id 
                      ? 'bg-brand-900 text-white hover:bg-brand-800' 
                      : 'text-gray-700'
                  }`}
                >
                  <span className="font-semibold text-sm md:text-base">{category.title}</span>
                  {activeTab === category.id && <ArrowRight size={16} />}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:w-3/4">
            <div className="mb-8">
              <h4 className="text-2xl font-bold text-brand-800 mb-2">{activeCategory.title}</h4>
              <p className="text-gray-600 italic">{activeCategory.description}</p>
            </div>

            <div className="grid gap-8">
              {activeCategory.items.map((item: CatalogItem, index: number) => (
                <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="md:w-1/3 relative">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover min-h-[200px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:w-2/3 flex flex-col justify-between">
                    <div>
                      <h5 className="text-xl font-bold text-brand-900 mb-3">{item.title}</h5>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">{item.description}</p>
                      
                      {item.features && (
                        <ul className="mb-6 space-y-2">
                          {item.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start text-sm text-gray-700">
                              <span className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <a 
                        href={`https://wa.me/584141234567?text=Hola, deseo consultar las especificaciones técnicas de: ${item.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-brand-accent hover:text-brand-accentHover group"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        Consultar Especificaciones Técnicas
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};