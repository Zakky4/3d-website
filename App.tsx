import React, { Suspense } from 'react';
import { Experience } from './components/Experience';

// Loading Screen Component
const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black text-white z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="font-mono text-xs tracking-widest animate-pulse">INITIALIZING NEURAL LINK...</div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Experience />
    </Suspense>
  );
};

export default App;