/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CartItem, Package } from '../types';
import { X, Plus, Minus, Trash2, ShieldCheck, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (packageId: string, quantity: number) => void;
  onRemoveItem: (packageId: string) => void;
  onProceedToCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.packageItem.price * item.quantity, 0);
  const igv = Math.round(subtotal * 0.18);
  const total = subtotal;
  const basePrice = subtotal - igv;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans" id="cart-drawer-overlay">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-slide-left">
          
          {/* Header - Almost black bg (#1A1A1A) */}
          <div className="px-4 py-5 bg-[#1A1A1A] text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#F59E0B]" />
              <h3 className="text-base font-medium tracking-tight">Tu carrito de servicios</h3>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FFF7E8] flex items-center justify-center text-[#F59E0B]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Tu carrito está vacío</h4>
                  <p className="text-xs text-gray-500 mt-1 max-w-[240px]">
                    Agrega uno de nuestros paquetes optimizados de negociokit para empezar a transformar tu negocio hoy.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-[#F59E0B] hover:bg-[#E8720C] text-[#1A1A1A] text-xs font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Ver planes disponibles
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const pkg = item.packageItem;
                return (
                  <div 
                    key={pkg.id} 
                    className="flex items-start gap-3 bg-gray-50 p-3 rounded-xl border border-black/5 shadow-2xs relative"
                    id={`cart-item-${pkg.id}`}
                  >
                    
                    {/* Item details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-medium text-[#1A1A1A] truncate">{pkg.name}</h4>
                        <button 
                          onClick={() => onRemoveItem(pkg.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                          title="Eliminar ítem"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-400 font-normal truncate mt-0.5">
                        {pkg.idealFor}
                      </p>
                      
                      <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-black/5">
                        {/* Quantity controls */}
                        <div className="flex items-center bg-white border border-gray-200 rounded-lg p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(pkg.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-50 text-gray-500 rounded transition-colors cursor-pointer"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-medium text-gray-700">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(pkg.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-50 text-gray-500 rounded transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        {/* Soles price */}
                        <span className="text-xs font-mono font-medium text-[#F59E0B]">
                          S/ {(pkg.price * item.quantity).toLocaleString('es-PE')}
                        </span>
                      </div>

                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Checkout Footer block */}
          {cart.length > 0 && (
            <div className="border-t border-black/5 p-4 bg-gray-50 space-y-4">
              
              {/* Receipt / Invoice breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Valor de venta (base):</span>
                  <span className="font-mono">S/ {basePrice.toLocaleString('es-PE')}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>I.g.v. (18% incluido):</span>
                  <span className="font-mono">S/ {igv.toLocaleString('es-PE')}</span>
                </div>
                <div className="flex justify-between text-[#1A1A1A] font-medium text-sm pt-2 border-t border-black/10">
                  <span>Total a pagar:</span>
                  <span className="font-mono text-[#F59E0B]">S/ {total.toLocaleString('es-PE')}</span>
                </div>
              </div>

              {/* Security info */}
              <div className="bg-[#FFF7E8] border border-[#F59E0B]/10 rounded-lg p-2.5 flex items-start gap-2 text-[10px] text-[#1A1A1A]">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Pagos seguros y encriptados</p>
                  <p className="text-gray-500">Emitimos boleta de venta o factura electrónica con ruc para tu contabilidad empresarial.</p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <button
                  onClick={onProceedToCheckout}
                  className="w-full py-2.5 px-4 bg-[#F59E0B] hover:bg-[#E8720C] text-[#1A1A1A] text-sm font-medium rounded-lg transition-colors duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  id="checkout-proceed-button"
                >
                  Proceder al pago seguro (S/ {total})
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2 bg-transparent hover:bg-gray-100 text-gray-500 text-xs font-medium rounded-lg transition-all"
                >
                  Seguir agregando servicios
                </button>
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
