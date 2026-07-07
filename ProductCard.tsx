/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Logo from './Logo';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
  onOpenTerms: () => void;
}

export default function Footer({ onNavigateToSection, onOpenTerms }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FFF7E8] text-[#1A1A1A] pt-12 pb-8 border-t border-black/5 font-sans" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: Logo and brief description */}
          <div className="md:col-span-1.5 space-y-4">
            <Logo variant="horizontal" iconSize="md" />
            <p className="text-sm text-[#1A1A1A]/70 leading-relaxed max-w-sm mt-2">
              El kit de herramientas para hacer crecer tu negocio. Soluciones prácticas para la pequeña y mediana empresa.
            </p>
          </div>

          {/* Column 2: Producto */}
          <div>
            <h5 className="text-sm font-medium text-[#1A1A1A] mb-3">Producto</h5>
            <ul className="space-y-2 text-sm text-[#1A1A1A]/70">
              <li>
                <button onClick={() => onNavigateToSection('marketplace')} className="hover:text-[#1A1A1A] transition-colors cursor-pointer text-left">
                  Módulos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('precios')} className="hover:text-[#1A1A1A] transition-colors cursor-pointer text-left">
                  Precios
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Compañía */}
          <div>
            <h5 className="text-sm font-medium text-[#1A1A1A] mb-3">Compañía</h5>
            <ul className="space-y-2 text-sm text-[#1A1A1A]/70">
              <li>
                <button onClick={onOpenTerms} className="hover:text-[#1A1A1A] transition-colors cursor-pointer text-left">
                  Nosotros
                </button>
              </li>
              <li>
                <button onClick={onOpenTerms} className="hover:text-[#1A1A1A] transition-colors cursor-pointer text-left">
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Recursos */}
          <div>
            <h5 className="text-sm font-medium text-[#1A1A1A] mb-3">Recursos</h5>
            <ul className="space-y-2 text-sm text-[#1A1A1A]/70">
              <li>
                <button onClick={() => onNavigateToSection('cotizador')} className="hover:text-[#1A1A1A] transition-colors cursor-pointer text-left">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={onOpenTerms} className="hover:text-[#1A1A1A] transition-colors cursor-pointer text-left">
                  Ayuda
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider line and copyright */}
        <div className="border-t border-black/10 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#1A1A1A]/50">
          <p>© {currentYear} negociokit. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <button onClick={onOpenTerms} className="hover:text-[#1A1A1A] transition-colors cursor-pointer">
              Términos
            </button>
            <button onClick={onOpenTerms} className="hover:text-[#1A1A1A] transition-colors cursor-pointer">
              Privacidad
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
