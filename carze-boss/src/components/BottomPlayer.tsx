import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, ShoppingCart } from 'lucide-react';
import { Beat } from '../types';

interface BottomPlayerProps {
  activeBeat: Beat | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onAddToCart: (beat: Beat) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
}

export default function BottomPlayer({
  activeBeat,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  onAddToCart,
  volume,
  onVolumeChange,
}: BottomPlayerProps) {
  const [waveformHeights, setWaveformHeights] = useState<number[]>(new Array(16).fill(4));

  // Run a real pulsating animation loop for the waveform lines if playing!
  useEffect(() => {
    let animationId: any;
    if (isPlaying) {
      const animate = () => {
        setWaveformHeights(
          new Array(16).fill(0).map(() => Math.floor(Math.random() * 16) + 4)
        );
        animationId = setTimeout(animate, 120);
      };
      animate();
    } else {
      setWaveformHeights(new Array(16).fill(4));
    }

    return () => clearTimeout(animationId);
  }, [isPlaying]);

  if (!activeBeat) return null;

  return (
    <div 
      className="fixed bottom-0 w-full z-50 h-24 bg-[#141313]/95 backdrop-blur-xl border-t border-white/14 shadow-[0_-10px_40px_rgba(161,72,250,0.15)] flex items-center justify-between px-6 md:px-12"
      id="bottom-audio-player-bar"
    >
      {/* LEFT BLOCK: cover plus names */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-12 h-12 rounded bg-white/5 overflow-hidden flex-shrink-0 border border-white/10">
          <img
            src={activeBeat.image}
            alt={activeBeat.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="hidden sm:block">
          <div className="font-bold text-slate-100 text-sm font-sans">{activeBeat.title}</div>
          <div className="font-mono text-[9px] text-[#c4c7c7] tracking-widest mt-0.5 uppercase">
            CARZE BOSS
          </div>
        </div>
      </div>

      {/* CENTER BLOCK: controls and fluctuating waveforms */}
      <div className="flex flex-col items-center gap-1.5 w-1/3">
        <div className="flex items-center gap-6">
          <button 
            onClick={onPrev}
            className="text-[#c4c7c7] hover:text-[#e5e2e1] active:scale-95 transition-all cursor-pointer"
            id="player-btn-prev"
            title="Beat anterior"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          <button
            onClick={onPlayPause}
            className="w-12 h-12 rounded-full bg-[#dcb8ff] text-[#480081] flex items-center justify-center shadow-[0_0_15px_rgba(161,72,250,0.5)] active:scale-110 hover:scale-105 transition-all cursor-pointer"
            id="player-btn-play-toggle"
            title={isPlaying ? 'Pausar loop' : 'Reproducir loop'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current translate-x-0.5" />
            )}
          </button>
          
          <button
            onClick={onNext}
            className="text-[#c4c7c7] hover:text-[#e5e2e1] active:scale-95 transition-all cursor-pointer"
            id="player-btn-next"
            title="Siguiente beat"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>

        {/* Dynamic visual waveform representation */}
        <div className="hidden md:flex items-center gap-[3px] h-5 w-full max-w-[200px] justify-center opacity-70 mt-1">
          {waveformHeights.map((h, index) => (
            <div
              key={index}
              className="w-[3px] bg-[#dcb8ff] rounded-full transition-all duration-150"
              style={{
                height: `${h}px`,
                backgroundColor: isPlaying ? '#dcb8ff' : '#444748',
              }}
            />
          ))}
        </div>
      </div>

      {/* RIGHT BLOCK: sound volume slider & checkout fast buy button */}
      <div className="flex items-center justify-end gap-6 w-1/3">
        {/* volume controls bar */}
        <div className="flex items-center gap-2 group">
          <Volume2 className="w-4 h-4 text-[#c4c7c7] group-hover:text-white transition-colors" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="w-16 md:w-24 h-1 bg-white/10 hover:bg-white/20 accent-[#dcb8ff] rounded-full appearance-none cursor-pointer outline-none hidden sm:block"
            id="player-volume-slider"
            title="Volumen"
          />
        </div>

        <button
          onClick={() => onAddToCart(activeBeat)}
          className="btn-premium bg-gradient-to-r from-[#a148fa] to-[#480081] text-white px-5 py-2.5 rounded-lg font-mono text-[9px] font-bold tracking-widest hidden lg:flex items-center gap-2 hover:scale-105 active:scale-95 hover:shadow-[0_0_15px_rgba(161,72,250,0.4)] transition-all cursor-pointer"
          id="player-btn-quick-buy"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          ${activeBeat.price} - COMPRAR
        </button>
      </div>
    </div>
  );
}
