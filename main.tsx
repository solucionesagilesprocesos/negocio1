/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, X, ArrowUpRight } from 'lucide-react';

interface WhatsAppWidgetProps {
  phoneNumber?: string; // default "51949152515"
  defaultMessage?: string;
}

export default function WhatsAppWidget({
  phoneNumber = '51968118959',
  defaultMessage = 'Hola negociokit, me gustaría recibir más información sobre sus servicios de herramientas digitales y automatización.'
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customText, setCustomText] = useState('');
  const [hasNotified, setHasNotified] = useState(false);

  // Automatically show a small tooltip after 3 seconds to attract B2B leads
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasNotified(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMsg = customText.trim() || defaultMessage;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(finalMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  const selectPreset = (msg: string) => {
    setCustomText(msg);
  };

  const presets = [
    "Hola, me interesa contratar el paquete pro",
    "Deseo una consultoría gratuita para mi negocio",
    "Quisiera cotizar un asistente ia para mi negocio"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans select-none" id="whatsapp-floating-support">
      
      {/* Small Tooltip / Badge for lead attraction */}
      {hasNotified && !isOpen && (
        <div className="bg-white text-gray-800 text-xs py-2 px-3.5 rounded-xl shadow-lg border border-gray-100 mb-3 max-w-[240px] animate-fade-in relative mr-2">
          <button 
            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center text-[9px] font-bold"
            onClick={(e) => {
              e.stopPropagation();
              setHasNotified(false);
            }}
          >
            ×
          </button>
          <div className="flex items-center gap-1.5 font-medium text-brand-primary mb-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>¿Preguntas sobre negociokit?</span>
          </div>
          <p className="text-[11px] text-gray-500">Hola, soy tu asesor de soporte. ¡Escríbeme al WhatsApp hoy!</p>
        </div>
      )}

      {/* Main Interactive Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 md:w-96 overflow-hidden mb-4 animate-scale-up glow-card">
          
          {/* Support Header */}
          <div className="bg-[#0f6e56] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                {/* Simulated Agent Avatar */}
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-base border border-white/30">
                  DP
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#0f6e56] rounded-full"></span>
              </div>
              <div>
                <h5 className="font-medium text-sm tracking-tight">Soporte técnico negociokit</h5>
                <span className="text-[10px] text-emerald-100 flex items-center gap-1">
                  En línea • Lima, Perú
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Bubble Simulation */}
          <div className="p-4 bg-gray-50 max-h-60 overflow-y-auto space-y-3">
            <div className="bg-white rounded-xl rounded-tl-none p-3 border border-gray-100 text-xs shadow-xs text-gray-700 leading-relaxed">
              🇵🇪 ¡Hola! Bienvenido a <strong>negociokit</strong>.
              <br /><br />
              Ayudamos a automatizar tus reportes y operaciones. ¿Tienes algún requerimiento o deseas asesoría con nuestros planes de precios?
            </div>

            {/* Quick preset chips */}
            <div className="space-y-1.5 pt-2">
              <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Preguntas rápidas:</p>
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => selectPreset(p)}
                  className="w-full text-left bg-white hover:bg-emerald-50 hover:border-emerald-200 border border-gray-200 p-2 rounded-lg text-[11px] text-gray-700 transition-all font-medium flex items-center justify-between cursor-pointer"
                >
                  <span>{p}</span>
                  <ArrowUpRight className="w-3 h-3 text-gray-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Form to submit chat to WhatsApp */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Escribe tu mensaje aquí..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white transition-all text-gray-800"
            />
            <button
              type="submit"
              className="p-2.5 bg-[#0f6e56] hover:bg-[#0c5c47] text-white rounded-xl transition-colors cursor-pointer"
              title="Enviar por WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setHasNotified(false);
        }}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#1ebd59] text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 relative group cursor-pointer"
        aria-label="Contactar por WhatsApp"
        id="whatsapp-fab-button"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping group-hover:animate-none"></span>
        <svg
          className="w-7 h-7 fill-white"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.706 1.457h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
        </svg>
      </button>
    </div>
  );
}
