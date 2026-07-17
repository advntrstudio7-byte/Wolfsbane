import React, { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export default function CustomVideoPlayer({ src, poster }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (src && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full h-full group overflow-hidden cursor-pointer bg-luxury-dark" onClick={togglePlay}>
      {/* Media Layer */}
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
          autoPlay
        />
      ) : (
        <div 
          className={`w-full h-full bg-cover bg-center transition-transform duration-[30s] ease-linear ${isPlaying ? 'scale-125' : 'scale-100'}`}
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}
      
      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      {/* Custom Controls Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); togglePlay(); }}
          className="w-24 h-24 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white hover:bg-black/60 hover:scale-105 hover:border-luxury-gold/50 transition-all duration-300"
        >
          {isPlaying ? <Pause strokeWidth={1} size={40} /> : <Play strokeWidth={1} size={40} className="ml-2" />}
        </button>
      </div>
    </div>
  );
}
