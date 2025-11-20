import React from 'react';
import { COMPANY_INFO } from '../constants';
import { MapPin, Phone, Mail, Clock, ChevronUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          
          {/* Brand & Call to Action */}
          <div className="space-y-6">
             <span className="font-display font-bold text-2xl">
              WELLTEC<span className="text-brand-accent">APLICACIONES</span>
            </span>
            <p className="text-gray-300 leading-relaxed">
              ¿Necesita una solución para su pozo? Nuestro equipo de ingeniería está listo para asesorarle con la herramienta adecuada para garantizar eficiencia y seguridad.
            </p>
            <a 
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-block bg-brand-accent hover:bg-brand-accentHover text-white font-bold py-3 px-6 rounded transition-colors"
            >
              Contactar Ahora
            </a>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b border-white/20 pb-2 inline-block">Contacto</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-brand-accent flex-shrink-0 mt-1" />
                <span>{COMPANY_INFO.location}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-brand-accent flex-shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-brand-accent flex-shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b border-white/20 pb-2 inline-block">Horario de Atención</h4>
            <div className="flex items-start text-gray-300">
               <Clock className="w-5 h-5 mr-3 text-brand-accent flex-shrink-0 mt-1" />
               <p>{COMPANY_INFO.hours}</p>
            </div>
            <div className="mt-8">
              <p className="text-xs text-gray-400">
                &copy; {new Date().getFullYear()} {COMPANY_INFO.name} Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex justify-between items-center flex-col sm:flex-row text-sm text-gray-400">
          <p>Ingeniería y Servicios para la Industria Petrolera</p>
          <a href="#home" className="flex items-center hover:text-brand-accent transition-colors mt-4 sm:mt-0">
            Volver arriba <ChevronUp className="ml-1 w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};