import React, { useEffect, useState } from 'react';

export default function SkillBar({ name, percentage }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Animación suave de llenado tras el montaje
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold tracking-wide text-brand-on-surface">
          {name}
        </span>
        <span className="text-xs font-mono text-brand-secondary font-bold">
          {width}%
        </span>
      </div>
      
      {/* Track */}
      <div className="w-full h-3 bg-brand-surface-bright/40 rounded-full overflow-visible relative border border-brand-outline/5">
        {/* Fill */}
        <div 
          className="h-full bg-brand-secondary rounded-full transition-all duration-1000 ease-out relative"
          style={{ width: `${width}%` }}
        >
          {/* Glow effect at the end of the bar */}
          {width > 0 && (
            <span 
              className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#4cd7f6] rounded-full shadow-[0_0_12px_4px_rgba(76,215,246,0.8)]"
              style={{ transform: 'translate(50%, -50%)' }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
