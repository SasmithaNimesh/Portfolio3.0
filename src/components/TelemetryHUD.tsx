import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

export const TelemetryHUD: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <div className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4 pointer-events-none select-none font-mono text-[10px] text-white/40 tracking-widest">
      {/* Top Coordinate */}
      <span className="text-[#65FF00] font-bold">
        {percent < 10 ? `00${percent}` : percent < 100 ? `0${percent}` : percent}%
      </span>

      {/* Progress Track Line */}
      <div className="w-[1.5px] h-28 bg-white/10 relative overflow-hidden">
        <motion.div
          className="w-full bg-[#65FF00] origin-top"
          style={{ height: `${percent}%` }}
        />
      </div>

      {/* Vertical Label */}
      <span className="[writing-mode:vertical-rl] uppercase tracking-[0.25em] text-[9px] text-white/30">
        SCROLL // TELEMETRY
      </span>
    </div>
  );
};

