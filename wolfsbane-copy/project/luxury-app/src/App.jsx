import React, { useEffect } from 'react';
import Lenis from 'lenis';
import FlyThrough from './components/FlyThrough';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-luxury-dark min-h-screen text-luxury-light font-sans selection:bg-luxury-gold selection:text-black">
      <FlyThrough />
      
      {/* Spacer to allow scrolling and observe the GSAP pinning effect */}
      <section className="h-[150vh] flex items-start justify-center pt-32 bg-[#111] relative z-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <p className="text-luxury-gold tracking-[0.3em] text-xs uppercase mb-6 font-sans">
            The Vision
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white leading-snug">
            Experience Unparalleled <br/> Elegance
          </h2>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-light max-w-2xl mx-auto">
            Our properties are designed to harmonize with the surroundings, offering a sanctuary of peace and ultimate luxury. 
            Step into a world where every detail is meticulously crafted to perfection.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
