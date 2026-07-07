/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartItem, Package, Order } from '../types';
import { 
  X, 
  CreditCard, 
  QrCode, 
  FileText, 
  ShieldCheck, 
  Lock, 
  Smartphone, 
  CheckCircle, 
  Printer, 
  ArrowRight,
  Download,
  AlertCircle
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onPaymentSuccess: (order: Order) => void;
}

type PaymentMethod = 'credit_card' | 'yape_plin' | 'pago_efectivo';

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  onPaymentSuccess
}: CheckoutModalProps) {
  if (!isOpen) return null;

  // Form Fields
  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [docType, setDocType] = useState<'RUC' | 'DNI'>('RUC');
  const [docNumber, setDocNumber] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');

  // Credit Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // PagoEfectivo / Yape fields
  const [yapeTxId, setYapeTxId] = useState('');

  // UI state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.packageItem.price * item.quantity, 0);
  const igv = Math.round(subtotal * 0.18);
  const total = subtotal;
  const basePrice = subtotal - igv;

  // Card formatter helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(value);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setCardExpiry(value.substring(0, 5));
  };

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const maxLen = docType === 'RUC' ? 11 : 8;
    setDocNumber(value.substring(0, maxLen));
  };

  // Validation
  const validateForm = () => {
    if (!customerName.trim()) return 'Nombre del representante es requerido';
    if (!companyName.trim()) return 'Nombre o Razón Social es requerida';
    if (!email.trim() || !email.includes('@')) return 'Ingresa un correo corporativo válido';
    if (!phone.trim() || phone.length < 9) return 'Ingresa un número telefónico de contacto válido de Perú (mínimo 9 dígitos)';
    if (docType === 'RUC' && docNumber.length !== 11) return 'El RUC debe tener exactamente 11 dígitos';
    if (docType === 'DNI' && docNumber.length !== 8) return 'El DNI debe tener exactamente 8 dígitos';

    if (paymentMethod === 'credit_card') {
      if (cardNumber.replace(/\s/g, '').length < 15) return 'Número de tarjeta inválido';
      if (!cardName.trim()) return 'Nombre en la tarjeta es requerido';
      if (cardExpiry.length < 5) return 'Fecha de vencimiento incompleta';
      if (cardCvv.length < 3) return 'Código CVV incompleto';
    } else if (paymentMethod === 'yape_plin') {
      if (!yapeTxId.trim() || yapeTxId.length < 4) return 'Por favor, ingresa el código de operación o tu número celular de Yape/Plin';
    }

    return '';
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const error = validateForm();
    if (error) {
      setErrorMsg(error);
      return;
    }

    // Start simulation steps
    setIsProcessing(true);
    setProcessStep('Conectando con Servidor de Pasarela Segura (Niubiz/Sunat)...');

    setTimeout(() => {
      setProcessStep('Validando fondos bancarios y tokenizando transacción...');
      
      setTimeout(() => {
        setProcessStep('Generando Comprobante de Pago Electrónico ante la SUNAT...');
        
        setTimeout(() => {
          // Finish and generate Order
          const txId = yapeTxId.trim() || 'TX-' + Math.floor(Math.random() * 900000 + 100000);
          const newOrder: Order = {
            id: 'DO-' + Math.floor(Math.random() * 90000 + 10000),
            items: [...cart],
            total: total,
            customerName: customerName,
            companyName: companyName,
            rucOrDni: `${docType} ${docNumber}`,
            phone: phone,
            email: email,
            date: new Date().toLocaleDateString('es-PE'),
            paymentMethod: paymentMethod,
            paymentStatus: 'success',
            transactionId: txId
          };

          setCompletedOrder(newOrder);
          setIsProcessing(false);
          onPaymentSuccess(newOrder);
        }, 1500);
      }, 1500);
    }, 1500);
  };

  // Build the WhatsApp direct message containing details
  const getWhatsAppReceiptUrl = () => {
    if (!completedOrder) return '#';
    const itemsText = completedOrder.items.map(i => `- ${i.quantity}x Paquete ${i.packageItem.name} (S/ ${i.packageItem.price * i.quantity})`).join('%0A');
    const text = `*¡Hola negociokit! He completado un pago desde la web.*%0A%0A` +
      `*Orden:* ${completedOrder.id}%0A` +
      `*Cliente:* ${completedOrder.customerName}%0A` +
      `*Razón Social:* ${completedOrder.companyName}%0A` +
      `*Documento:* ${completedOrder.rucOrDni}%0A` +
      `*Total:* S/ ${completedOrder.total}%0A` +
      `*Fecha:* ${completedOrder.date}%0A` +
      `*ID de Transacción:* ${completedOrder.transactionId}%0A%0A` +
      `*Servicios Adquiridos:*%0A${itemsText}%0A%0A` +
      `_Por favor, confírmenme la fecha de inicio del servicio técnico para agendar la llamada inicial de coordinación._`;
    
    return `https://wa.me/51968118959?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="checkout-modal-overlay">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-gray-100 overflow-hidden animate-scale-up glow-card flex flex-col md:flex-row md:max-h-[90vh]">
        
        {/* Left Side: Receipt view on Success OR Form View */}
        {completedOrder ? (
          /* SUCCESS VIEW */
          <div className="p-6 md:p-8 flex-1 overflow-y-auto space-y-6 text-center" id="checkout-success-container">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                Transacción Aprobada
              </span>
              <h3 className="text-xl font-medium text-gray-800 mt-3">¡Gracias por confiar en negociokit!</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">
                Hemos enviado un correo a <strong className="text-gray-700">{completedOrder.email}</strong> con los detalles técnicos de inicio y el comprobante electrónico autorizado por SUNAT.
              </p>
            </div>

            {/* Virtual Invoice / Boleta visual */}
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 text-left max-w-md mx-auto font-mono text-xs text-gray-700 space-y-3.5 relative">
              <div className="absolute top-2 right-2 border border-gray-300 rounded px-1.5 py-0.5 text-[8px] text-gray-400 font-bold uppercase tracking-wider">
                Copia Cliente
              </div>
              
              <div className="text-center border-b border-dashed border-gray-300 pb-3">
                <p className="font-sans font-medium text-sm text-[#1A1A1A]">negociokit S.A.C.</p>
                <p className="text-[10px] text-gray-400 font-normal">RUC: 20609385934 • Lima, Perú</p>
                <p className="text-[9px] text-gray-400 font-normal">Herramientas digitales y automatización b2b</p>
              </div>

              <div className="space-y-1 text-[11px]">
                <p><strong>Nro. Comprobante:</strong> {completedOrder.id}</p>
                <p><strong>Fecha Emisión:</strong> {completedOrder.date}</p>
                <p><strong>Razón Social:</strong> {completedOrder.companyName}</p>
                <p><strong>Doc. Identidad:</strong> {completedOrder.rucOrDni}</p>
                <p><strong>Representante:</strong> {completedOrder.customerName}</p>
                <p><strong>Contacto:</strong> {completedOrder.phone}</p>
              </div>

              <div className="border-t border-b border-dashed border-gray-300 py-2.5 space-y-1">
                <p className="font-bold text-[10px] text-gray-400 uppercase tracking-wider mb-1">Detalle del Pedido:</p>
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{item.quantity}x {item.packageItem.name}</span>
                    <span>S/ {(item.packageItem.price * item.quantity).toLocaleString('es-PE')}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-right text-[11px]">
                <div className="flex justify-between">
                  <span>Valor de Venta (Base):</span>
                  <span>S/ {(completedOrder.total - Math.round(completedOrder.total * 0.18)).toLocaleString('es-PE')}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>I.G.V (18% Incluido):</span>
                  <span>S/ {Math.round(completedOrder.total * 0.18).toLocaleString('es-PE')}</span>
                </div>
                <div className="flex justify-between font-bold text-[#1450a3] pt-1.5 border-t border-gray-200">
                  <span>Total Pagado:</span>
                  <span>S/ {completedOrder.total.toLocaleString('es-PE')} SOLES</span>
                </div>
              </div>

              <div className="text-center pt-2 text-[9px] text-gray-400">
                <p>Medio de pago: {completedOrder.paymentMethod.toLowerCase()}</p>
                <p>Id transacción pasarela: {completedOrder.transactionId}</p>
                <p className="mt-2 text-[#E8720C] font-medium font-sans">¡Gracias por su compra en negociokit!</p>
              </div>
            </div>

            {/* Direct Connect to WhatsApp & Print receipts */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
              <a
                href={getWhatsAppReceiptUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" /> Enviar pedido a WhatsApp
              </a>
              <button
                onClick={() => window.print()}
                className="py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Imprimir boleta
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-gray-400 hover:text-gray-600 font-semibold underline block pt-2 mx-auto"
            >
              Cerrar esta ventana y volver a la web
            </button>
          </div>
        ) : isProcessing ? (
          /* PROCESSING / GATEWAY AUTHORIZATION LOADER */
          <div className="p-12 md:p-24 flex-1 flex flex-col items-center justify-center text-center space-y-6" id="checkout-processing-container">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-[#FFF7E8] border-t-[#F59E0B] rounded-full animate-spin"></div>
              <Lock className="w-6 h-6 text-[#F59E0B] absolute inset-0 m-auto" />
            </div>
            <div>
              <h4 className="text-base font-medium text-[#1A1A1A]">Pasarela de pagos segura en proceso</h4>
              <p className="text-xs text-gray-500 font-mono mt-2 animate-pulse">{processStep}</p>
            </div>
            <div className="max-w-xs text-[10px] text-gray-400 bg-gray-50 p-2.5 rounded-lg border border-gray-100 leading-normal">
              🛡️ No cierres el navegador ni actualices la página. Tu transacción está siendo procesada bajo encriptación SSL de 256 bits.
            </div>
          </div>
        ) : (
          /* CHECKOUT PAYMENT FORM VIEW */
          <form onSubmit={handlePaymentSubmit} className="flex-1 p-6 md:p-8 overflow-y-auto space-y-6" id="checkout-form-container">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0d1b2a]">Checkout de Compra Segura</h3>
                <p className="text-xs text-[#6b7280]">Completa los datos de tu empresa en Perú para emitir el comprobante.</p>
              </div>
              <button 
                type="button" 
                onClick={onClose} 
                className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border-l-4 border-[#a32d2d] text-[#a32d2d] p-3 rounded-r-lg text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Billing metadata (RUC, Business name) */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-1.5">
                1. Datos de Facturación / Contácto
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Document selector */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-600">Tipo de Documento</label>
                  <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200">
                    <button
                      type="button"
                      onClick={() => { setDocType('RUC'); setDocNumber(''); }}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${docType === 'RUC' ? 'bg-[#F59E0B] text-[#1A1A1A] shadow-xs' : 'text-gray-600 hover:bg-gray-200/50'}`}
                    >
                      Ruc (empresa)
                    </button>
                    <button
                      type="button"
                      onClick={() => { setDocType('DNI'); setDocNumber(''); }}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${docType === 'DNI' ? 'bg-[#F59E0B] text-[#1A1A1A] shadow-xs' : 'text-gray-600 hover:bg-gray-200/50'}`}
                    >
                      Dni (persona)
                    </button>
                  </div>
                </div>

                {/* Doc Number */}
                <div className="space-y-1.5">
                  <label htmlFor="doc_number" className="block text-xs font-semibold text-gray-600">
                    Número de {docType}
                  </label>
                  <input
                    type="text"
                    id="doc_number"
                    value={docNumber}
                    onChange={handleDocumentChange}
                    placeholder={docType === 'RUC' ? '20XXXXXXXXX' : 'XXXXXXXX'}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="company_name" className="block text-xs font-semibold text-gray-600">
                    Razón Social / Nombre Comercial
                  </label>
                  <input
                    type="text"
                    id="company_name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ej. Comercializador Lima Norte S.A.C."
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="customer_name" className="block text-xs font-semibold text-gray-600">
                    Nombre del Representante de Coordinación
                  </label>
                  <input
                    type="text"
                    id="customer_name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-600">
                    Correo Corporativo (Envío del Comprobante)
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ejemplo@empresa.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-xs font-semibold text-gray-600">
                    Celular de Coordinación (Perú)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').substring(0, 9))}
                    placeholder="Ej. 949152515"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Payment method selector */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-1.5">
                2. Medio de Pago Seguro
              </h4>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit_card')}
                  className={`py-3 px-2 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${paymentMethod === 'credit_card' ? 'bg-[#FFF7E8] border-[#F59E0B] text-[#E8720C]' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                >
                  <CreditCard className="w-5 h-5 shrink-0" />
                  <span className="text-[10px] font-medium">Tarjeta crédito</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('yape_plin')}
                  className={`py-3 px-2 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${paymentMethod === 'yape_plin' ? 'bg-[#FFF7E8] border-[#F59E0B] text-[#E8720C]' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                >
                  <QrCode className="w-5 h-5 shrink-0" />
                  <span className="text-[10px] font-medium">Yape o plin qr</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pago_efectivo')}
                  className={`py-3 px-2 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${paymentMethod === 'pago_efectivo' ? 'bg-[#FFF7E8] border-[#F59E0B] text-[#E8720C]' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                >
                  <FileText className="w-5 h-5 shrink-0" />
                  <span className="text-[10px] font-medium">Pagoefectivo cip</span>
                </button>
              </div>

              {/* Conditional Inputs Based on Method */}
              {paymentMethod === 'credit_card' ? (
                /* CREDIT CARD FIELDS & LIVE CARD GRAPHIC */
                <div className="space-y-4 pt-1 animate-fade-in">
                  
                  {/* Virtual card preview */}
                  <div className="relative w-full max-w-[340px] h-48 mx-auto perspective-1000 mb-6">
                    <div className={`relative w-full h-full text-white transition-transform duration-500 transform-style-preserve-3d rounded-xl ${isCardFlipped ? 'rotate-y-180' : ''}`}>
                      
                      {/* FRONT OF THE CARD */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1450a3] to-[#0d1b2a] rounded-xl p-5 flex flex-col justify-between backface-hidden shadow-md border border-white/10">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-mono tracking-wider font-semibold">DashOps B2B Card</span>
                          {/* Simulated EMV Chip */}
                          <div className="w-10 h-7 bg-amber-200/90 rounded-sm relative overflow-hidden flex items-center justify-center">
                            <span className="border-r border-b border-gray-600/40 absolute inset-1"></span>
                          </div>
                        </div>
                        
                        <div className="text-sm font-mono tracking-widest py-2">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </div>

                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-[8px] text-gray-400 uppercase">Titular Tarjeta</p>
                            <p className="text-xs font-mono tracking-wider truncate max-w-[180px]">
                              {cardName.toUpperCase() || 'REPRESENTANTE LEGAL'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-[8px] text-gray-400 uppercase">Expira</p>
                            <p className="text-xs font-mono">{cardExpiry || 'MM/AA'}</p>
                          </div>
                        </div>
                      </div>

                      {/* BACK OF THE CARD */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1b2a] to-gray-800 rounded-xl flex flex-col justify-between py-5 rotate-y-180 backface-hidden shadow-md border border-white/10">
                        <div className="w-full h-10 bg-black"></div>
                        <div className="px-5">
                          <div className="bg-gray-100 h-8 rounded text-right flex items-center justify-end px-3">
                            <span className="text-black font-mono font-bold tracking-wider italic mr-2 text-xs">CVV:</span>
                            <span className="text-black font-mono font-bold tracking-widest text-xs">{cardCvv || '•••'}</span>
                          </div>
                        </div>
                        <div className="px-5 flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded-full bg-red-500 opacity-80"></div>
                          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 opacity-80 -ml-2.5"></div>
                          <span className="text-[7px] text-gray-400 font-mono">Procesado de forma 100% encriptada y autorizada</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Credit Card text fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="card_number" className="block text-xs font-semibold text-gray-600">Número de Tarjeta</label>
                      <input
                        type="text"
                        id="card_number"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        onFocus={() => setIsCardFlipped(false)}
                        placeholder="4000 1234 5678 9010"
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="card_name" className="block text-xs font-semibold text-gray-600">Nombre en la Tarjeta</label>
                      <input
                        type="text"
                        id="card_name"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        onFocus={() => setIsCardFlipped(false)}
                        placeholder="Ej. CARLOS MENDOZA S"
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="card_expiry" className="block text-xs font-semibold text-gray-600">Vencimiento (MM/AA)</label>
                      <input
                        type="text"
                        id="card_expiry"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        onFocus={() => setIsCardFlipped(false)}
                        placeholder="12/28"
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="card_cvv" className="block text-xs font-semibold text-gray-600">CVV (3-4 dígitos)</label>
                      <input
                        type="password"
                        id="card_cvv"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                        onFocus={() => setIsCardFlipped(true)}
                        onBlur={() => setIsCardFlipped(false)}
                        placeholder="•••"
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-gray-800"
                        required
                      />
                    </div>
                  </div>
                </div>
              ) : paymentMethod === 'yape_plin' ? (
                /* YAPE / PLIN QR VISUAL WITH INSTRUCTIONS */
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-4 animate-fade-in text-center">
                  <div className="max-w-[150px] mx-auto bg-white p-2.5 rounded-lg border border-gray-100 shadow-2xs">
                    {/* Simulated QR code */}
                    <div className="aspect-square bg-gray-100 flex items-center justify-center p-2 rounded relative">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://wa.me/51949152515" 
                        alt="QR Pago DashOps" 
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-extrabold text-[8px]">
                        Y / P
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-1 max-w-sm mx-auto">
                    <p className="text-xs font-bold text-gray-800">Escanea desde tu app bancaria (Yape o Plin)</p>
                    <p className="text-[11px] text-[#0d1b2a] font-medium">A nombre de: <strong>DashOps Perú S.A.C.</strong></p>
                    <p className="text-[11px] text-[#1450a3] font-bold">Celular registrado: +51 949 152 515</p>
                    <p className="text-[10px] text-gray-500 leading-relaxed pt-1">
                      Escanea, efectúa el pago de <strong className="text-brand-primary">S/ {total}</strong> y escribe el código de operación o tu número de celular abajo para validar de inmediato.
                    </p>
                  </div>

                  <div className="max-w-xs mx-auto space-y-1.5 text-left">
                    <label htmlFor="yape_tx_id" className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                      Código de Operación o Número Celular
                    </label>
                    <input
                      type="text"
                      id="yape_tx_id"
                      value={yapeTxId}
                      onChange={(e) => setYapeTxId(e.target.value)}
                      placeholder="Ej. 984532 o 9XXXXXXXX"
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-brand-primary transition-all text-gray-800 text-center font-mono font-bold"
                      required
                    />
                  </div>
                </div>
              ) : (
                /* PAGO EFECTIVO BANK TRANSFER INSTRUCTIONS */
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3.5 animate-fade-in">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center font-bold text-amber-700 text-lg">
                      CIP
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800">Código de Pago PagoEfectivo Generado</p>
                      <p className="text-[10px] text-gray-500">Transfiere de forma segura por internet o banca móvil.</p>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-gray-100 text-center space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tu código CIP de prueba:</p>
                    <p className="text-xl font-mono font-black text-brand-primary tracking-wider">3094 1525</p>
                    <p className="text-[11px] text-gray-600 font-semibold">Total a transferir: S/ {total}</p>
                  </div>

                  <p className="text-[10px] text-gray-500 leading-normal">
                    💡 <strong>¿Cómo funciona?</strong> Copia el código CIP anterior, abre la app de tu banco favorito (BCP, BBVA, Interbank, Scotiabank), ingresa a la sección "Pago de Servicios", busca "PagoEfectivo", digita el código de arriba y confirma tu pago. Al presionar el botón de abajo confirmamos de manera instantánea.
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#F59E0B] hover:bg-[#E8720C] text-[#1A1A1A] text-sm font-medium rounded-lg transition-colors duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              id="submit-payment-button"
            >
              <ShieldCheck className="w-4 h-4" /> Autorizar pago seguro de S/ {total}
            </button>
          </form>
        )}

        {/* Right Side: Order Summary */}
        <div className="w-full md:w-80 bg-[#fafafa] border-t md:border-t-0 md:border-l border-gray-200 p-6 flex flex-col justify-between" id="checkout-sidebar-summary">
          <div className="space-y-5">
            <div className="hidden md:flex items-center justify-between pb-3 border-b border-gray-200">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0d1b2a]">Resumen</h4>
              <button 
                onClick={onClose} 
                className="p-1 rounded-full hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selected products */}
            <div className="space-y-3.5 max-h-[30vh] overflow-y-auto">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tus Planes Seleccionados:</p>
              {cart.map((item) => (
                <div key={item.packageItem.id} className="flex items-start gap-2 text-xs">
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#0d1b2a] truncate">{item.packageItem.name}</p>
                    <p className="text-[10px] text-gray-500">{item.quantity}x Pago Único</p>
                  </div>
                  <span className="font-mono font-bold text-gray-600">
                    S/ {(item.packageItem.price * item.quantity).toLocaleString('es-PE')}
                  </span>
                </div>
              ))}
            </div>

            {/* Breakdowns */}
            <div className="border-t border-gray-200 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Base imponible:</span>
                <span className="font-mono">S/ {basePrice.toLocaleString('es-PE')}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>IGV (18% Incl.):</span>
                <span className="font-mono">S/ {igv.toLocaleString('es-PE')}</span>
              </div>
              <div className="flex justify-between text-[#0d1b2a] font-bold text-sm pt-2 border-t border-gray-200">
                <span>Total a cobrar:</span>
                <span className="font-mono text-[#1450a3]">S/ {total.toLocaleString('es-PE')}</span>
              </div>
            </div>
          </div>

          {/* Verification labels */}
          <div className="mt-6 pt-4 border-t border-gray-200/60 text-[10px] text-gray-400 space-y-2 font-mono">
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-500">✔</span>
              <span>Conexión cifrada SSL</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-500">✔</span>
              <span>SUNAT Factura Electrónica</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-500">✔</span>
              <span>Pasarela Homologada</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
