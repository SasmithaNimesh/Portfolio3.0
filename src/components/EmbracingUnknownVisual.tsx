import React from 'react';

export const EmbracingUnknownVisual: React.FC = () => {
  return (
    <div className="absolute inset-0 h-full w-full pointer-events-none">
      <img
        src="/assets/confident-elevator-full-section.jpg"
        alt="Sasmitha Nimesh standing confidently in a modern elevator"
        tabIndex={-1}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[78%_50%] sm:object-[72%_50%] lg:object-center"
      />
    </div>
  );
};
