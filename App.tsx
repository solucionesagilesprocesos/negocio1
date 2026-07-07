/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Logo from './Logo';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export default function Navbar({
  cart,
  onOpenCart,
  onOpenAccount,
  onNavigateToSection
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Módulos, Precios, Recursos as requested + Nosotros section
  const navLinks = [
    { name: 'Módulos', target: 'modulos' },
    { name: 'Precios', target: 'precios' },
    { name: 'Nosotros', target: 'nosotros' },
    { name: 'Recursos', target: 'cotizador' },
  ];

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigateToSection(target);
  };

  return (
    <nav className="bg-[#1A1A1A] text-white sticky top-0 z-40 border-b border-white/10" id="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[64px]">
          
          {/* Logo with inverted variant on dark bg */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleLinkClick('hero')}>
            <Logo variant="inverse" iconSize="md" />
          </div>

          {/* Navigation links - Medium font-weight (500), Sentence Case, no uppercase */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.target)}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Action buttons (Cart, Entrar/Account, Mobile toggle) */}
          <div className="flex items-center gap-3">
            
            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 hover:bg-white/10 rounded-lg transition-colors text-white flex items-center justify-center cursor-pointer focus:outline-none"
              aria-label="Abrir carrito"
              id="navbar-cart-button"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F59E0B] text-[#1A1A1A] text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center border border-[#1A1A1A]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Entrar Button - Solid brand orange (#F59E0B) */}
            <button
              onClick={onOpenAccount}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#E8720C] text-[#1A1A1A] text-sm font-medium rounded-lg transition-colors cursor-pointer"
              id="navbar-account-button"
            >
              Entrar
            </button>

            {/* Mobile Hamburger toggle */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Menú principal"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1A1A1A] border-t border-white/10 px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.target)}
              className="block w-full text-left text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg text-sm font-medium transition-colors"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="w-full text-center py-2 px-4 bg-[#F59E0B] hover:bg-[#E8720C] text-[#1A1A1A] text-sm font-medium rounded-lg transition-colors"
            >
              Entrar
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
