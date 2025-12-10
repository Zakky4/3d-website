import React from 'react';
import { Scroll } from '@react-three/drei';

interface SectionProps {
  children: React.ReactNode;
  align?: 'left' | 'right' | 'center';
}

const Section: React.FC<SectionProps> = ({ children, align = 'center' }) => {
  const alignClass = 
    align === 'left' ? 'items-start text-left' : 
    align === 'right' ? 'items-end text-right' : 
    'items-center text-center';

  return (
    <div className={`h-screen w-screen flex flex-col justify-center p-10 ${alignClass}`}>
      <div className="max-w-3xl">
        {children}
      </div>
    </div>
  );
};

export const Overlay: React.FC = () => {
  return (
    <Scroll html>
      {/* SECTION 1: HERO */}
      <Section align="center">
        <h1 className="text-8xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          NEON GENESIS
        </h1>
        <p className="text-xl text-cyan-300 tracking-[0.3em] uppercase mb-8 opacity-80">
          The Future of Computing
        </p>
        <div className="animate-bounce mt-10">
          <span className="text-xs border border-white/20 px-4 py-2 rounded-full backdrop-blur-md">
            SCROLL TO INITIALIZE
          </span>
        </div>
      </Section>

      {/* SECTION 2: FEATURES */}
      <Section align="left">
        <h2 className="text-6xl font-bold mb-6 text-white">
          CORE <span className="text-cyan-400">DECONSTRUCTION</span>
        </h2>
        <div className="bg-black/40 backdrop-blur-lg p-8 rounded-lg border-l-4 border-cyan-500 max-w-lg">
          <p className="text-lg leading-relaxed text-gray-300">
            Witness the internal architecture of the Genesis Core. 
            Powered by quantum threading and zero-latency optical transmission.
          </p>
          <ul className="mt-6 space-y-2 font-mono text-sm text-cyan-200">
            <li>> 1024 Qubits Processing</li>
            <li>> Self-Healing Material Structure</li>
            <li>> Neural Network Integration</li>
          </ul>
        </div>
      </Section>

      {/* SECTION 3: SPECS / CTA */}
      <Section align="right">
        <h2 className="text-6xl font-bold mb-6 text-white">
          SYSTEM <span className="text-pink-500">READY</span>
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-8 text-left bg-black/50 p-6 rounded-xl border border-white/10 backdrop-blur-md">
          <div className="p-4 border border-white/5 rounded">
            <div className="text-xs text-gray-500 uppercase">Thermal</div>
            <div className="text-2xl font-mono text-pink-400">0.001 K</div>
          </div>
          <div className="p-4 border border-white/5 rounded">
            <div className="text-xs text-gray-500 uppercase">Throughput</div>
            <div className="text-2xl font-mono text-cyan-400">100 PB/s</div>
          </div>
        </div>
        
        <button className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden">
          <span className="relative z-10 group-hover:text-white transition-colors duration-300">
            Acquire Prototype
          </span>
          <div className="absolute inset-0 bg-pink-600 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
        </button>
      </Section>
    </Scroll>
  );
};