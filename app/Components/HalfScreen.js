"use client"
import React, { useEffect, useState } from 'react';

const HalfScreen = ({ backgroundImage, heading, subheading, overlayOpacity = 0.4 }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Animation effect on mount
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex min-h-[42vh] items-end overflow-hidden border-b border-stone-900/10 bg-stone-200 sm:min-h-[50vh]">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          transform: isVisible ? 'scale(1)' : 'scale(1.03)'
        }}
      />
      <div 
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,18,28,0.28)_0%,rgba(13,18,28,0.52)_100%)]"
        style={{ opacity: overlayOpacity }}
      />
      <div className="relative section-wrap flex h-full w-full flex-col justify-end px-4 py-14 text-white sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-white/72">Selected work</p>
        <h1 
          className={`mb-4 text-4xl font-semibold leading-tight transition-all duration-700 ease-out md:text-5xl lg:text-6xl ${
            isVisible 
              ? 'translate-y-0 opacity-100' 
              : 'translate-y-8 opacity-0'
          }`}
        >
          {heading}
        </h1>
        
        {subheading && (
          <p 
            className={`max-w-2xl text-base leading-7 text-white/80 transition-all duration-700 delay-200 ease-out md:text-lg ${
              isVisible 
                ? 'translate-y-0 opacity-100' 
                : 'translate-y-8 opacity-0'
            }`}
          >
            {subheading}
          </p>
        )}
        <div 
          className={`mt-6 h-px w-20 bg-white/45 transition-all duration-700 delay-400 ease-out ${
            isVisible 
              ? 'scale-x-100 opacity-100' 
              : 'scale-x-0 opacity-0'
          }`}
        />
        </div>
      </div>
    </div>
  );
};

export default HalfScreen;