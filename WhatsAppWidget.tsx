/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Bell,
  RefreshCw,
  Mail,
  Zap,
  Play,
  CheckCircle,
  Smartphone,
  DollarSign,
  Layers,
  ArrowRight
} from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
}

function MetricCard({ title, value, change, isPositive, icon }: MetricCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{title}</p>
        <h3 className="text-xl font-bold text-gray-800 mt-1">{value}</h3>
        <span className={`inline-flex items-center text-xs mt-1.5 font-medium ${isPositive ? 'text-[#0f6e56]' : 'text-[#a32d2d]'}`}>
          {isPositive ? '↑' : '↓'} {change} <span className="text-gray-400 ml-1">vs ayer</span>
        </span>
      </div>
      <div className="p-3 bg-gray-50 rounded-lg text-brand-primary">
        {icon}
      </div>
    </div>
  );
}

export default function InteractiveDashboardDemo() {
  const [timeframe, setTimeframe] = useState<'today' | 'week' | 'month'>('week');
  const [sales, setSales] = useState(12480);
  const [ordersCount, setOrdersCount] = useState(87);
  const [alertCount, setAlertCount] = useState(1);
  const [recentSales, setRecentSales] = useState([
    { id: 1, customer: "Minimarket El Sol", amount: 450, time: "Hace 5 min", status: "Completado" },
    { id: 2, customer: "Ferretería Sullana", amount: 1200, time: "Hace 20 min", status: "Completado" },
    { id: 3, customer: "Clínica Dental Sur", amount: 350, time: "Hace 1 hora", status: "Completado" },
  ]);

  const [automationActive, setAutomationActive] = useState({
    stock: true,
    report: true,
    whatsapp: false
  });

  const [notification, setNotification] = useState<string | null>(null);

  // Auto clear notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Handle simulation actions
  const triggerNewSale = () => {
    const clients = [
      "Farmacia San Juan", "Bodega Doña Mary", "Café Miraflores",
      "Restaurante Huancayo", "Zapatería Trujillo", "Librería Minerva"
    ];
    const randomClient = clients[Math.floor(Math.random() * clients.length)];
    const randomAmount = Math.floor(Math.random() * 350) + 100;
    
    setSales(prev => prev + randomAmount);
    setOrdersCount(prev => prev + 1);
    
    const newSale = {
      id: Date.now(),
      customer: randomClient,
      amount: randomAmount,
      time: "Justo ahora",
      status: "Completado"
    };

    setRecentSales(prev => [newSale, ...prev.slice(0, 2)]);
    setNotification(`🎉 ¡Venta automatizada! ${randomClient} compró S/ ${randomAmount}.`);

    // If whatsapp automation is on, trigger WhatsApp simulation notification
    if (automationActive.whatsapp) {
      setTimeout(() => {
        setNotification(`📱 Notificación WhatsApp enviada a +51 949152515 para alertar de la venta.`);
      }, 1500);
    }
  };

  const triggerLowStockSim = () => {
    setAlertCount(prev => prev + 1);
    setNotification(`🚨 Alerta enviada por correo: "Stock crítico de Bolsas de Embalaje - Menos de 10 unidades".`);
  };

  const toggleAutomation = (key: 'stock' | 'report' | 'whatsapp') => {
    setAutomationActive(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      setNotification(`🔧 Automatización "${
        key === 'stock' ? 'Alerta de Stock Correo' :
        key === 'report' ? 'Reporte Automatizado PDF' :
        'Envío Alertas WhatsApp'
      }" ${updated[key] ? 'ACTIVADA' : 'DESACTIVADA'}.`);
      return updated;
    });
  };

  // Sales data for rendering chart based on timeframe
  const chartData = {
    today: [
      { label: "08:00", val: 800 },
      { label: "10:00", val: 1500 },
      { label: "12:00", val: 3200 },
      { label: "14:00", val: 2400 },
      { label: "16:00", val: 1900 },
      { label: "18:00", val: 2680 },
    ],
    week: [
      { label: "Lun", val: 1200 },
      { label: "Mar", val: 1800 },
      { label: "Mié", val: 1540 },
      { label: "Jue", val: 2100 },
      { label: "Vie", val: 2900 },
      { label: "Sáb", val: 2940 },
    ],
    month: [
      { label: "Sem 1", val: 8500 },
      { label: "Sem 2", val: 9800 },
      { label: "Sem 3", val: 11200 },
      { label: "Sem 4", val: 12480 },
    ]
  };

  const activeChart = chartData[timeframe];
  const maxVal = Math.max(...activeChart.map(d => d.val));

  return (
    <div className="bg-[#fafafa] rounded-2xl border border-gray-200/80 shadow-lg glow-card overflow-hidden text-gray-800" id="live-dashboard-demo">
      
      {/* Header bar */}
      <div className="bg-[#0d1b2a] text-white px-5 py-3.5 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#a32d2d] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#854f0b] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#0f6e56] inline-block"></span>
          <span className="text-xs font-mono ml-2 text-gray-400">DashOps Control v2.4 (Simulador en Vivo)</span>
        </div>
        <div className="flex items-center gap-2 text-xs bg-brand-navy-light px-3 py-1.5 rounded-lg border border-gray-700/60">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-mono text-emerald-400">Canal de Datos Activo</span>
        </div>
      </div>

      {/* Control Simulator Overlay Banner */}
      <div className="bg-brand-light/90 border-b border-brand-ice px-4 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-brand-navy">
          <Zap className="w-4 h-4 text-brand-primary animate-bounce" />
          <span className="font-medium">
            <strong className="text-brand-primary font-bold">¡Prueba interactiva!</strong> Usa los botones para simular eventos en tu negocio peruano y mira cómo reacciona el dashboard en tiempo real:
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={triggerNewSale}
            className="px-3 py-1.5 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3 fill-white" /> +1 Venta
          </button>
          <button
            onClick={triggerLowStockSim}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Bell className="w-3 h-3" /> Alerta Stock
          </button>
        </div>
      </div>

      {/* Main Dashboard body */}
      <div className="p-5 md:p-6 space-y-6">
        
        {/* Dynamic Alert Banner */}
        {notification && (
          <div className="bg-emerald-50 border-l-4 border-[#0f6e56] text-[#0f6e56] p-3 rounded-r-lg text-xs font-medium flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{notification}</span>
            </div>
            <button className="text-gray-400 hover:text-gray-600 font-bold ml-2 text-sm" onClick={() => setNotification(null)}>×</button>
          </div>
        )}

        {/* Dashboard Title & Quick Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h4 className="text-lg font-bold text-brand-navy">Panel Operativo: Negocio Demo S.A.C.</h4>
            <p className="text-xs text-gray-500">Última sincronización: hace unos segundos (Automática)</p>
          </div>
          <div className="bg-white p-1 rounded-lg border border-gray-200 inline-flex gap-1 self-start">
            <button
              onClick={() => setTimeframe('today')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${timeframe === 'today' ? 'bg-[#1450a3] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Hoy
            </button>
            <button
              onClick={() => setTimeframe('week')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${timeframe === 'week' ? 'bg-[#1450a3] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Semana
            </button>
            <button
              onClick={() => setTimeframe('month')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${timeframe === 'month' ? 'bg-[#1450a3] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Mes
            </button>
          </div>
        </div>

        {/* Bento KPIs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard
            title="Ingresos Estimados"
            value={`S/ ${sales.toLocaleString('es-PE')}`}
            change={timeframe === 'today' ? '+12%' : timeframe === 'week' ? '+18.4%' : '+22.5%'}
            isPositive={true}
            icon={<TrendingUp className="w-5 h-5 text-brand-primary" />}
          />
          <MetricCard
            title="Pedidos Recibidos"
            value={`${ordersCount} órdenes`}
            change="+8.2%"
            isPositive={true}
            icon={<ShoppingBag className="w-5 h-5 text-brand-primary" />}
          />
          <MetricCard
            title="Alertas Activas"
            value={`${alertCount}`}
            change={alertCount > 2 ? '+2' : 'Estable'}
            isPositive={alertCount === 0}
            icon={<Bell className="w-5 h-5 text-amber-600" />}
          />
        </div>

        {/* Charts & Table section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Chart column */}
          <div className="lg:col-span-7 bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Flujo de Ingresos Recurrentes</h5>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#1450a3] inline-block"></span>
                <span>Soles (S/)</span>
              </div>
            </div>

            {/* Simulated SVG Bar chart */}
            <div className="h-44 flex items-end gap-2.5 px-2 pt-4 border-b border-gray-100">
              {activeChart.map((item, idx) => {
                const pct = (item.val / maxVal) * 90; // scale to 90% height
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full group justify-end">
                    <div className="relative w-full flex justify-center">
                      {/* Tooltip on hover */}
                      <span className="absolute -top-8 bg-[#0d1b2a] text-white text-[10px] py-1 px-1.5 rounded font-mono opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        S/ {item.val}
                      </span>
                    </div>
                    {/* Bar graphic */}
                    <div
                      style={{ height: `${pct || 15}%` }}
                      className="w-full bg-brand-primary hover:bg-brand-secondary rounded-t-sm transition-all duration-500 glow-primary cursor-pointer"
                    ></div>
                    {/* Label */}
                    <span className="text-[10px] font-mono text-gray-500 mt-2 truncate w-full text-center">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <div className="flex items-center justify-between text-[11px] text-gray-500 mt-2 pt-1 font-mono">
              <span>Mín: S/ {Math.min(...activeChart.map(d => d.val))}</span>
              <span>Prom: S/ {Math.round(activeChart.reduce((acc, c) => acc + c.val, 0) / activeChart.length)}</span>
              <span>Máx: S/ {maxVal}</span>
            </div>
          </div>

          {/* Automations Controls & Recent Sales */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Automation toggles */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 space-y-3">
              <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-brand-primary" /> Automatizaciones Activas
              </h5>
              
              <div className="space-y-2.5 pt-1">
                {/* Toggle 1: Stock Alert */}
                <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500 shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Alerta Stock Crítico (Mail)</p>
                      <p className="text-[10px] text-[#0f6e56]">Envia correo automático</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleAutomation('stock')}
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${automationActive.stock ? 'bg-[#0f6e56]' : 'bg-gray-300'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${automationActive.stock ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Toggle 2: Automated report */}
                <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors text-xs">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-gray-500 shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Reporte de Cierre (PDF)</p>
                      <p className="text-[10px] text-[#0f6e56]">Se genera a las 8:00 PM</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleAutomation('report')}
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${automationActive.report ? 'bg-[#0f6e56]' : 'bg-gray-300'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${automationActive.report ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Toggle 3: WhatsApp push notifications */}
                <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors text-xs">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-gray-500 shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Alertas WhatsApp a +51 949...</p>
                      <p className="text-[10px] text-gray-500">Notificaciones instantáneas</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleAutomation('whatsapp')}
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${automationActive.whatsapp ? 'bg-[#0f6e56]' : 'bg-gray-300'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${automationActive.whatsapp ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Recent table */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 flex-1 flex flex-col justify-between">
              <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Últimas Transacciones Recibidas</h5>
              
              <div className="space-y-2 pt-1 flex-1">
                {recentSales.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between text-xs border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-gray-800">{sale.customer}</p>
                      <span className="text-[10px] text-gray-500">{sale.time}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-brand-primary">S/ {sale.amount}</p>
                      <span className="inline-block text-[9px] font-medium bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full">
                        {sale.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
