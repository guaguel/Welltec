import React from 'react';
import { SERVICES } from '../constants';
import { Wrench, PenTool as DraftingCompass, Settings, Users } from 'lucide-react';

const iconMap: Record<string, React.FC<any>> = {
  'Wrench': Wrench,
  'DraftingCompass': DraftingCompass,
  'Settings': Settings,
  'Users': Users,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-brand-900 text-white relative overflow-hidden">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-accent rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute left-0 bottom-0 w-64 h-64 bg-brand-700 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-accent font-bold tracking-wide uppercase mb-2">Lo que ofrecemos</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
            Servicios Integrales
          </h3>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            En Welltec Aplicaciones, no solo entregamos herramientas; entregamos soluciones operativas completas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-brand-accent rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {Icon && <Icon className="text-white w-6 h-6" />}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};