import React from 'react';

const RadarLoader: React.FC = () => {
  return (
    <div className="relative flex items-center justify-center w-64 h-64 mb-8">
      {/* Background circles */}
      <div className="absolute inset-0 border-2 border-green-500/20 rounded-full" />
      <div className="absolute inset-4 border-2 border-green-500/20 rounded-full" />
      <div className="absolute inset-12 border-2 border-green-500/20 rounded-full" />
      <div className="absolute inset-24 border-2 border-green-500/30 rounded-full bg-green-500/5" />
      
      {/* Center blip */}
      <div className="absolute w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] z-10" />

      {/* Scanning line */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 origin-bottom-left radar-sweep bg-gradient-to-l from-green-500/40 to-transparent" />
      </div>

      {/* Pulsing effects for found objects */}
      <div className="absolute top-10 left-16 w-2 h-2 bg-red-400 rounded-full opacity-0 animate-[pulse_3s_ease-in-out_infinite_1s]" />
      <div className="absolute bottom-12 right-10 w-2 h-2 bg-red-400 rounded-full opacity-0 animate-[pulse_3s_ease-in-out_infinite_2.5s]" />
      <div className="absolute top-1/2 left-8 w-2 h-2 bg-red-400 rounded-full opacity-0 animate-[pulse_3s_ease-in-out_infinite_1.5s]" />

      <div className="absolute -bottom-16 text-center w-full">
        <p className="text-green-700 font-mono text-sm tracking-wider animate-pulse">
          SCANNING AREA...
        </p>
      </div>
    </div>
  );
};

export default RadarLoader;
