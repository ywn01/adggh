import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  // Slant style ASCII art for MOONY
  const asciiArt = `
    __  ___  ____   ____    _   __  __  __
   /  |/  / / __ \\ / __ \\  / | / /  \\ \\/ /
  / /|_/ / / / / // / / / /  |/ /    \\  / 
 / /  / / / /_/ // /_/ / / /|  /     / /  
/_/  /_/  \\____/ \\____/ /_/ |_/     /_/   
`;

  return (
    <div className={`relative select-none flex justify-center items-center ${className}`}>
      {/* ASCII Art Container */}
      <pre 
        className="font-mono font-bold leading-[0.6] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 text-[10px] sm:text-[12px]"
        style={{ 
            textShadow: '0 0 15px rgba(255,255,255,0.15)',
        }}
      >
        {asciiArt}
      </pre>
      
      {/* Scanlines Overlay for the Logo specifically */}
      <div className="absolute inset-0 w-full h-full pointer-events-none mix-blend-color-dodge opacity-50" 
           style={{
             backgroundImage: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8) 50%)',
             backgroundSize: '100% 4px'
           }}>
      </div>
      
      {/* Subtle Glitch/Noise Overlay */}
      <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none">
         <div className="w-full h-full bg-white/5 animate-pulse"></div>
      </div>
    </div>
  );
};