import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface TopNavBarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onScrollTo: (id: string) => void;
}

export default function TopNavBar({ cart, onOpenCart, onScrollTo }: TopNavBarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#141313]/95 backdrop-blur-xl border-b border-white/10">
      <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-2xl font-black tracking-tighter text-[#e5e2e1]"
          id="nav-logo"
        >
          CARZE BOSS
        </a>

        <div className="hidden md:flex gap-8 items-center">
          <button 
            onClick={() => onScrollTo('beats')}
            className="text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors font-medium text-sm cursor-pointer"
            id="nav-btn-beats"
          >
            Beats
          </button>
          <button 
            onClick={() => onScrollTo('licenses')}
            className="text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors font-medium text-sm cursor-pointer"
            id="nav-btn-licenses"
          >
            Licencias
          </button>
          <button 
            onClick={() => onScrollTo('about')}
            className="text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors font-medium text-sm cursor-pointer"
            id="nav-btn-about"
          >
            Productor
          </button>
          <button 
            onClick={() => onScrollTo('contact')}
            className="text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors font-medium text-sm cursor-pointer"
            id="nav-btn-contact"
          >
            Contacto
          </button>

          {/* Cart Icon trigger */}
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors flex items-center justify-center cursor-pointer"
            id="nav-btn-cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#a148fa] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {cart.length}
              </span>
            )}
          </button>

          <button 
            onClick={() => onScrollTo('beats')}
            className="btn-premium bg-gradient-to-r from-[#a148fa] to-[#480081] text-white px-6 py-2.5 rounded-full font-mono text-xs font-bold tracking-wider hover:scale-105 hover:shadow-[0_0_20px_rgba(161,72,250,0.4)] transition-all cursor-pointer"
            id="nav-btn-listen"
          >
            ESCUCHAR BEATS
          </button>
        </div>

        {/* Mobile menu trigger + cart */}
        <div className="flex md:hidden gap-4 items-center">
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-[#c4c7c7] hover:text-[#e5e2e1]"
            id="mobile-nav-cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#a148fa] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => onScrollTo('beats')}
            className="btn-premium bg-gradient-to-r from-[#a148fa] to-[#480081] text-white px-4 py-1.5 rounded-full font-mono text-[10px] font-bold tracking-wider"
            id="mobile-nav-listen"
          >
            BEATS
          </button>
        </div>
      </div>
    </nav>
  );
}
