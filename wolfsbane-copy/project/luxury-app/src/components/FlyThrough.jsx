import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FlyThrough() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const roomTextRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Load Metadata
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setVideoLoaded(true);
      video.pause();
      video.currentTime = 0;
    };

    if (video.readyState >= 2) {
      handleLoadedMetadata();
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  useLayoutEffect(() => {
    if (!videoLoaded || !videoRef.current) return;

    let ctx = gsap.context(() => {
      const video = videoRef.current;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%', // Provides 4 screen-heights of scrolling
          pin: true,
          scrub: 1.2, // Smooth interpolation (1.2 seconds catch-up)
        }
      });

      // 1. Scrub the video timeline
      tl.to(video, {
        currentTime: video.duration || 1,
        ease: 'none',
        duration: 1
      }, 0);

      // 2. Initial Title Fade Out
      tl.to(textRef.current, {
        opacity: 0,
        y: -100,
        scale: 0.95,
        ease: 'power2.inOut',
        duration: 0.15 // Fades out in the first 15% of scroll
      }, 0);

      // 3. New text appearing as we "go inside" (e.g. at 40% scroll)
      tl.fromTo(roomTextRef.current, {
        opacity: 0,
        y: 100,
        scale: 1.05
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        ease: 'power2.out',
        duration: 0.2
      }, 0.4);

      // Optional: fade the second text out as we scroll further
      tl.to(roomTextRef.current, {
        opacity: 0,
        y: -50,
        ease: 'power2.in',
        duration: 0.15
      }, 0.7);

    }, containerRef);

    return () => ctx.revert();
  }, [videoLoaded]);

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-luxury-dark overflow-hidden">
      {/* 
        CRITICAL NOTE FOR FINAL VIDEO:
        Standard MP4 videos use inter-frame compression, making backwards seeking (scrolling up) laggy.
        For buttery-smooth scrubbing, you MUST encode your final video with frequent keyframes (interval=1).
        You can do this using FFmpeg in your terminal:
        `ffmpeg -i your_drone_video.mp4 -g 1 -c:v libx264 -preset fast -crf 23 flythrough.mp4`
      */}
      <video
        ref={videoRef}
        src="/flythrough.mp4"
        className="absolute inset-0 w-full h-full object-cover origin-center transform-gpu"
        muted
        playsInline
        preload="auto"
      />

      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      {/* Initial Hero Text */}
      <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="text-center px-4 transform-gpu">
          <p className="text-luxury-gold tracking-[0.4em] text-xs md:text-sm uppercase mb-6 font-sans">
            Scroll to Enter
          </p>
          <h1 className="text-white text-5xl md:text-7xl lg:text-[6rem] font-serif leading-tight drop-shadow-2xl">
            The Sanctuary
          </h1>
        </div>
      </div>

      {/* Internal Room Text */}
      <div ref={roomTextRef} className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-0">
        <div className="text-center px-4 transform-gpu">
          <h2 className="text-white text-4xl md:text-6xl font-serif leading-tight drop-shadow-xl">
            Impeccable <br/> Interior Design
          </h2>
        </div>
      </div>
    </div>
  );
}
