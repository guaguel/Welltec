import React from 'react';
import { ShieldCheck, Award, TrendingUp, Users } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-accent font-bold tracking-wide uppercase mb-2">La Empresa</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-900">
            Compromiso con la Excelencia Técnica
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Philosophy */}
            <div className="bg-slate-50 p-8 rounded-xl border-l-4 border-brand-accent shadow-sm">
              <h4 className="text-xl font-bold text-brand-800 mb-3 flex items-center">
                <Users className="w-6 h-6 mr-2 text-brand-accent" /> Nuestra Filosofía
              </h4>
              <p className="text-gray-600 leading-relaxed">
                En Welltec Aplicaciones C.A., nos dedicamos a elevar el estándar de las operaciones de fondo de pozo. 
                Desde nuestra fundación, operamos bajo un compromiso inquebrantable con la excelencia técnica y la satisfacción del cliente.
              </p>
            </div>

            {/* Quality Policy */}
            <div>
              <h4 className="text-xl font-bold text-brand-800 mb-3 flex items-center">
                <Award className="w-6 h-6 mr-2 text-brand-accent" /> Política de Calidad
              </h4>
              <p className="text-gray-600 leading-relaxed mb-4">
                Nuestra prioridad es ofrecer herramientas y servicios de alta gama para la instalación, mantenimiento, fabricación y alquiler en operaciones de Coiled Tubing y Snubbing.
                Cumplimos rigurosamente con procedimientos basados en las normas <strong>ISO 9000</strong>.
              </p>
              <blockquote className="border-l-2 border-gray-300 pl-4 italic text-gray-500">
                "Nuestro objetivo es claro: Calidad, Eficiencia y Rentabilidad para su operación."
                <footer className="text-sm font-bold text-brand-900 mt-1">- Sean Camacho, Presidente</footer>
              </blockquote>
            </div>

            {/* QHSE */}
            <div className="bg-brand-900 text-white p-8 rounded-xl shadow-xl">
              <h4 className="text-xl font-bold mb-3 flex items-center">
                <ShieldCheck className="w-6 h-6 mr-2 text-brand-accent" /> QHSE: Seguridad y Ambiente
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Garantizamos condiciones óptimas de Seguridad e Higiene Industrial. Protegemos la integridad física de nuestro equipo, 
                las instalaciones y el medio ambiente, minimizando riesgos y evitando cualquier impacto negativo en la comunidad.
              </p>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://picsum.photos/600/800?random=20" 
              alt="Industrial Operation" 
              className="rounded-lg shadow-lg w-full h-64 object-cover"
            />
             <img 
              src="https://picsum.photos/600/800?random=21" 
              alt="Engineers discussing" 
              className="rounded-lg shadow-lg w-full h-64 object-cover translate-y-8"
            />
            <img 
              src="https://picsum.photos/600/800?random=22" 
              alt="Machinery close up" 
              className="rounded-lg shadow-lg w-full h-64 object-cover"
            />
            <img 
              src="https://picsum.photos/600/800?random=23" 
              alt="Safety Inspection" 
              className="rounded-lg shadow-lg w-full h-64 object-cover translate-y-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
};