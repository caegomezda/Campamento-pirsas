"use client";
import React, { useState, useEffect } from 'react';
import { 
  Flame, Compass, Zap, Map, ArrowRight, 
  Shield, Star, Tent, Clock, Sparkles,
  ChevronRight, Mountain, Trophy, Coffee, Moon, Sun, Backpack
} from 'lucide-react';

export default function PirsasPremiumFinal() {
  const [timeLeft, setTimeLeft] = useState({ D: '00', H: '00', M: '00', S: '00' });

  useEffect(() => {
    const timer = setInterval(() => {
      // Fecha exacta del volante: 16 de Mayo de 2026 a las 07:00 (Alistamiento)
      const target = new Date('2026-05-16T07:00:00').getTime();
      const now = new Date().getTime();
      const diff = target - now;
      if (diff > 0) {
        setTimeLeft({
          D: Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, '0'),
          H: Math.floor((diff / (1000 * 60 * 60)) % 24).toString().padStart(2, '0'),
          M: Math.floor((diff / 1000 / 60) % 60).toString().padStart(2, '0'),
          S: Math.floor((diff / 1000) % 60).toString().padStart(2, '0'),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans overflow-x-hidden selection:bg-lime-400 selection:text-black">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;500;800&display=swap');
        
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
        
        .gradient-text {
          background: linear-gradient(135deg, #a3e635 0%, #22c55e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .dynamic-island {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .bg-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(132, 204, 22, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(60px);
          z-index: 0;
        }
      `}</style>

      <div className="bg-glow -top-40 -left-40 animate-pulse" />
      <div className="bg-glow bottom-0 right-0 opacity-50" />

      <main className="relative z-10 max-w-7xl mx-auto p-6 md:p-12 space-y-16 font-jakarta">
        
        {/* --- HERO SECTION --- */}
        <section className="relative pt-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-8 hover:scale-105 transition-transform">
            <Shield className="text-lime-400" size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Grupo 4 Pirsas // Ad Sidera Tollere Vultus</span>
          </div>

          <h1 className="text-5xl md:text-[7rem] font-[800] leading-[0.9] tracking-tighter mb-8 uppercase">
            CAMPAMENTO <br/>
            <span className="gradient-text italic">AVENTURA</span>
          </h1>

          <p className="max-w-2xl text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-10">
            "Más que un campamento, <span className="text-white font-bold italic underline decoration-lime-500">una aventura que nos une</span>." Vive la mística del Grupo Scout Pirsas en un entorno de élite.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-lime-500 hover:bg-lime-400 text-black px-10 py-4 rounded-full font-black uppercase text-sm transition-all transform hover:scale-105 flex items-center gap-2 shadow-xl shadow-lime-500/20">
              <Backpack size={18} /> Qué Llevar <ChevronRight size={18} />
            </button>
            <div className="flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10">
              <Star className="text-yellow-500 fill-yellow-500" size={18} />
              <span className="font-bold uppercase text-xs tracking-widest text-gray-300">16 - 18 DE MAYO</span>
            </div>
          </div>
        </section>

        {/* --- GRID PRINCIPAL --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* RELOJ HORIZONTAL GIGANTE */}
          <div className="md:col-span-12 lg:col-span-12 bg-neutral-900/40 backdrop-blur-3xl border border-white/10 p-10 md:p-14 rounded-[3rem] relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-1000">
              <Trophy size={450} strokeWidth={1} />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
              <div className="flex flex-col shrink-0 border-l-4 border-lime-500 pl-6">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-lime-500 mb-2">Despliegue_Inminente</h2>
                <p className="text-4xl font-light text-white/90 tracking-tighter">
                  Misión <br /> <span className="font-black text-white">ACTIVADA</span>
                </p>
              </div>

              <div className="flex flex-1 justify-between items-end max-w-4xl mx-auto w-full">
                {Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col items-center group/unit">
                    <div className="relative">
                      <span className="absolute inset-0 blur-3xl bg-lime-500/20 opacity-0 group-hover/unit:opacity-100 transition-opacity" />
                      <span className="text-6xl sm:text-8xl md:text-[9rem] font-black tracking-tighter leading-none text-white tabular-nums relative">
                        {value}
                      </span>
                    </div>
                    <span className="mt-4 text-[10px] font-black uppercase tracking-[0.5em] text-lime-500/50 group-hover/unit:text-lime-500">
                      {unit === 'D' ? 'Días' : unit === 'H' ? 'Horas' : unit === 'M' ? 'Min' : 'Seg'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* UBICACIÓN CARD */}
          <div className="md:col-span-5 bg-gradient-to-br from-lime-500 to-green-600 p-[1px] rounded-[40px]">
            <div className="bg-[#020617] w-full h-full rounded-[39px] p-10 flex flex-col justify-between hover:bg-transparent transition-all duration-500 group">
              <div className="flex justify-between items-start">
                <div className="p-4 bg-lime-500/10 rounded-2xl group-hover:bg-black/20">
                  <Map size={32} className="text-lime-400 group-hover:text-black" />
                </div>
                <span className="text-[10px] font-black text-lime-500 group-hover:text-black uppercase tracking-widest italic">Destino Confirmado</span>
              </div>
              <div className="mt-8">
                <h3 className="text-4xl font-black tracking-tighter mb-2 group-hover:text-black leading-none uppercase">KM 41 <br/>VEREDA PALERMO</h3>
                <p className="text-gray-500 group-hover:text-black/70 font-bold uppercase text-[10px] tracking-widest">Manizales · Caldas · Colombia</p>
              </div>
            </div>
          </div>

          {/* MÍSTICA CARD */}
          <div className="md:col-span-7 bg-white/5 border border-white/10 p-10 rounded-[40px] flex flex-col justify-center relative overflow-hidden group">
             <div className="grid grid-cols-2 gap-6 relative z-10">
                <div className="space-y-1">
                  <div className="text-lime-500 font-black text-xl italic uppercase">Naturaleza</div>
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-tighter">Exploración pura</div>
                </div>
                <div className="space-y-1">
                  <div className="text-lime-500 font-black text-xl italic uppercase">Amistad</div>
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-tighter">Hermandad Scout</div>
                </div>
                <div className="space-y-1">
                  <div className="text-lime-500 font-black text-xl italic uppercase">Liderazgo</div>
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-tighter">Crecimiento Personal</div>
                </div>
                <div className="space-y-1">
                  <div className="text-lime-500 font-black text-xl italic uppercase">Mística</div>
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-tighter">Fogata y Tradición</div>
                </div>
             </div>
             <Flame className="absolute -right-4 -bottom-4 opacity-5 group-hover:text-orange-500 group-hover:opacity-20 transition-all" size={200} />
          </div>
        </div>

        {/* --- CRONOGRAMA EXTRACTO --- */}
        <section className="space-y-10">
          <div className="flex items-center gap-6">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic">Orden de Operaciones</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* SÁBADO */}
            <div className="dynamic-island p-8 rounded-3xl border-t-4 border-lime-500">
               <div className="flex items-center gap-2 mb-6">
                 <Sun className="text-lime-500" size={20} />
                 <h3 className="font-black uppercase text-sm tracking-widest">Sábado 16</h3>
               </div>
               <ul className="space-y-6">
                 <li className="flex gap-4">
                   <span className="font-black text-lime-500 text-xs mt-1">07:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Salida Base</p>
                     <p className="text-[10px] text-gray-500">Alistamiento y salida de Manizales</p>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <span className="font-black text-lime-500 text-xs mt-1">10:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Armada de Campo</p>
                     <p className="text-[10px] text-gray-500">Plaza Banderas / Tabú</p>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <span className="font-black text-lime-500 text-xs mt-1">21:15</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Fogata de Integración</p>
                     <p className="text-[10px] text-gray-500">Mística y hermandad</p>
                   </div>
                 </li>
               </ul>
            </div>

            {/* DOMINGO */}
            <div className="dynamic-island p-8 rounded-3xl border-t-4 border-white/20">
               <div className="flex items-center gap-2 mb-6">
                 <Mountain className="text-gray-400" size={20} />
                 <h3 className="font-black uppercase text-sm tracking-widest text-gray-400">Domingo 17</h3>
               </div>
               <ul className="space-y-6">
                 <li className="flex gap-4">
                   <span className="font-black text-gray-400 text-xs mt-1">08:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Gran Excursión</p>
                     <p className="text-[10px] text-gray-500">Dominio del terreno</p>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <span className="font-black text-gray-400 text-xs mt-1">16:15</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Pista Enjabonada</p>
                     <p className="text-[10px] text-gray-500">Actividad de destreza</p>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <span className="font-black text-gray-400 text-xs mt-1">22:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">¡ASECHO!</p>
                     <p className="text-[10px] text-gray-500">Vigilancia nocturna estratégica</p>
                   </div>
                 </li>
               </ul>
            </div>

            {/* LUNES */}
            <div className="dynamic-island p-8 rounded-3xl border-t-4 border-emerald-500">
               <div className="flex items-center gap-2 mb-6">
                 <Coffee className="text-emerald-500" size={20} />
                 <h3 className="font-black uppercase text-sm tracking-widest text-emerald-500">Lunes 18</h3>
               </div>
               <ul className="space-y-6">
                 <li className="flex gap-4">
                   <span className="font-black text-emerald-500 text-xs mt-1">08:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Desmonte</p>
                     <p className="text-[10px] text-gray-500">Limpieza y buena acción</p>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <span className="font-black text-emerald-500 text-xs mt-1">10:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Última Formación</p>
                     <p className="text-[10px] text-gray-500">Cierre de ciclo aventura</p>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <span className="font-black text-emerald-500 text-xs mt-1">12:00</span>
                   <div>
                     <p className="font-bold text-sm uppercase">Llegada</p>
                     <p className="text-[10px] text-gray-500">Regreso a casa</p>
                   </div>
                 </li>
               </ul>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="mt-20 border-t border-white/5 bg-white/[0.01] p-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left z-10">
            <div className="text-3xl font-black italic tracking-tighter mb-2">PIRSAS G4</div>
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.6em] font-bold italic">Siempre Listos para Servir</p>
          </div>
          
          <div className="flex gap-4 z-10">
             {['CONOZCO', 'EXPLORO', 'DECIDO', 'ACTÚO'].map(tag => (
               <span key={tag} className="text-[9px] font-black border border-white/10 px-3 py-1 rounded-md text-gray-500">
                 {tag}
               </span>
             ))}
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-white/[0.02] pointer-events-none select-none">
          1944
        </div>
      </footer>
    </div>
  );
}