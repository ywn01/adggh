import React, { useEffect, useState } from 'react';

export const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("INITIALIZING");

  useEffect(() => {
    const steps = [
      { p: 20, t: "LOADING MODULES..." },
      { p: 45, t: "CONNECTING TO SECURE GATEWAY..." },
      { p: 70, t: "VERIFYING INTEGRITY..." },
      { p: 90, t: "ESTABLISHING SESSION..." },
      { p: 100, t: "READY" }
    ];

    let currentStep = 0;
    
    const interval = setInterval(() => {
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setTimeout(onComplete, 500);
        return;
      }

      const step = steps[currentStep];
      setProgress(step.p);
      setText(step.t);
      currentStep++;
    }, 400);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 text-zinc-400 font-mono">
      <div className="w-64 space-y-4">
        <div className="flex justify-between text-xs">
          <span>{text}</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-zinc-900 overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[10px] text-zinc-600 text-center opacity-50">
          MOONY SYSTEM V1.0.0
        </div>
      </div>
    </div>
  );
};