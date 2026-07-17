import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomVideoPlayer from './CustomVideoPlayer';

gsap.registerPlugin(ScrollTrigger);

export default function HeroBanner() {
  const containerRef = useRef(null);
  const mediaRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 1,
        }
      });

      // Scale media down and apply elegant border radius
      tl.to(mediaRef.current, {
        scale: 0.65,
        borderRadius: '32px',
        ease: 'power2.inOut'
      }, 0);

      // Split fade out and slide up for text
      tl.to(textRef.current, {
        y: -120,
        opacity: 0,
        scale: 0.95,
        ease: 'power2.inOut'
      }, 0);
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-luxury-dark flex items-center justify-center">
      {/* Media Background Layer */}
      <div className="absolute inset-0 z-0 origin-center will-change-transform flex items-center justify-center">
        <div ref={mediaRef} className="w-full h-full overflow-hidden transform-gpu">
          <CustomVideoPlayer poster="/luxury_architecture_bg.jpg" />
        </div>
      </div>

      {/* Typography Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div ref={textRef} className="text-center px-4 transform-gpu">
          <p className="text-luxury-gold tracking-[0.4em] text-xs md:text-sm uppercase mb-6 font-sans">
            Exclusive Residences
          </p>
          <h1 className="text-white text-5xl md:text-7xl lg:text-[6rem] font-serif leading-tight">
            The Era of <br/> Luxury Architecture
          </h1>
        </div>
      </div>
    </div>
  );
}
