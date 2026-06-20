import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Download, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, LicenseOption } from '../types';
import { LICENSES } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateLicense: (index: number, license: LicenseOption) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onRemoveItem,
  onUpdateLicense,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [shippingForm, setShippingForm] = useState({
    nombre: '',
    email: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.toUpperCase() === 'BOSS20') {
      setAppliedDiscount(20); // 20% discount
    } else {
      alert('Código inválido. Intenta con BOSS20 para obtener 20% de descuento.');
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.license.price, 0);
  };

  const subtotal = calculateSubtotal();
  const discountAmount = subtotal * (appliedDiscount / 100);
  const total = subtotal - discountAmount;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingForm.nombre || !shippingForm.email || !shippingForm.cardNumber) return;

    setIsProcessing(true);
    // Simulate real gateway authorization delay
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutStep('success');
    }, 1800);
  };

  const handleResetCart = () => {
    onClearCart();
    setCheckoutStep('cart');
    setAppliedDiscount(0);
    setDiscountCode('');
    setShippingForm({ nombre: '', email: '', cardNumber: '', cardExpiry: '', cardCvc: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Background backing blur curtain */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-md" 
      />

      <div className="absolute inset-y-0 right-0 max-w-full pl-10 flex">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-screen max-w-md bg-[#141313] border-l border-white/10 text-slate-100 flex flex-col shadow-2xl relative"
        >
          {/* Header block */}
          <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#dcb8ff]" />
              <h2 className="text-lg font-black font-display text-slate-100">
                {checkoutStep === 'cart' && 'Carrito de Compras'}
                {checkoutStep === 'shipping' && 'Detalles de Pago'}
                {checkoutStep === 'success' && '¡Pedido Completado!'}
              </h2>
            </div>
            
            <button 
              onClick={onClose}
              className="p-1 text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors rounded-full hover:bg-white/5 cursor-pointer"
              id="cart-drawer-close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Drawer contents */}
          <div className="flex-1 overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              {checkoutStep === 'cart' && (
                <motion.div 
                  key="cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {cart.length === 0 ? (
                    <div className="text-center py-16 flex flex-col items-center justify-center">
                      <ShoppingBag className="w-12 h-12 text-[#c4c7c7]/20 mb-4" />
                      <p className="text-sm text-[#c4c7c7] font-sans">El carrito está vacío.</p>
                      <button
                        onClick={onClose}
                        className="mt-4 px-6 py-2 border border-white/10 hover:bg-white/5 text-xs text-[#dcb8ff] rounded-lg font-mono font-bold cursor-pointer"
                      >
                        Explorar catálogo
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Products feed */}
                      <div className="space-y-4">
                        {cart.map((item, index) => (
                          <div 
                            key={`${item.beat.id}-${index}`}
                            className="bg-[#181818]/60 p-4 rounded-xl border border-white/5 flex gap-4 items-start relative group"
                          >
                            <img
                              src={item.beat.image}
                              alt={item.beat.title}
                              className="w-14 h-14 rounded object-cover flex-shrink-0"
                            />
                            
                            <div className="flex-1 min-w-0 pr-6">
                              <h4 className="font-bold text-sm text-slate-100 truncate">{item.beat.title}</h4>
                              
                              {/* License picker tool directly inside cart! */}
                              <div className="mt-2">
                                <label className="text-[9px] font-mono font-bold text-[#c4c7c7]/50 block uppercase">
                                  LICENCIA SELECCIONADA
                                </label>
                                <select
                                  value={item.license.id}
                                  onChange={(e) => {
                                    const selected = LICENSES.find(l => l.id === e.target.value);
                                    if (selected) onUpdateLicense(index, selected);
                                  }}
                                  className="mt-1 bg-black/40 border border-white/10 hover:border-[#a148fa]/30 text-white text-xs py-1 px-2 rounded-md outline-none cursor-pointer"
                                  id={`cart-item-select-${index}`}
                                >
                                  {LICENSES.map(l => (
                                    <option key={l.id} value={l.id} className="bg-[#141313]">
                                      {l.name} (${l.price})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="text-right flex flex-col justify-between h-14">
                              <span className="font-bold text-sm text-[#dcb8ff] font-sans">
                                ${item.license.price}
                              </span>
                              
                              <button
                                onClick={() => onRemoveItem(index)}
                                className="text-white/20 hover:text-red-400 p-1 rounded transition-colors self-end"
                                title="Eliminar del carrito"
                                id={`cart-btn-remove-${index}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Promo Coupons */}
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          placeholder="Código de cupón (ej: BOSS20)"
                          className="flex-1 bg-black/40 border border-white/10 rounded-lg px-2.5 py-2.5 text-xs text-[#e5e2e1] uppercase placeholder-white/25 outline-none focus:border-[#a148fa] transition-colors"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 border border-[#a148fa]/50 text-[#dcb8ff] hover:bg-[#a148fa]/10 transition-colors text-xs font-mono rounded-lg font-bold cursor-pointer"
                        >
                          APLICAR
                        </button>
                      </form>

                      {/* Summary calculations */}
                      <div className="space-y-3 pt-6 border-t border-white/5 font-sans">
                        <div className="flex justify-between text-xs text-[#c4c7c7]">
                          <span>Subtotal</span>
                          <span>${subtotal}</span>
                        </div>
                        {appliedDiscount > 0 && (
                          <div className="flex justify-between text-xs text-green-400">
                            <span>Descuento ({appliedDiscount}%)</span>
                            <span>-${discountAmount}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-xs text-[#c4c7c7]">
                          <span>Impuestos & Gastos de Procesamiento</span>
                          <span>Gratis (0%)</span>
                        </div>
                        <div className="flex justify-between font-black text-sm pt-3 border-t border-white/5">
                          <span>Total a Pagar</span>
                          <span className="text-[#dcb8ff] text-base">${total}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setCheckoutStep('shipping')}
                        className="btn-premium w-full bg-gradient-to-r from-[#a148fa] to-[#480081] text-white py-4 rounded-xl font-mono text-xs font-bold tracking-widest hover:scale-105 hover:shadow-[0_0_20px_rgba(161,72,250,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-6"
                        id="cart-btn-checkout"
                      >
                        PROCEDER AL PAGO
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </motion.div>
              )}

              {checkoutStep === 'shipping' && (
                <motion.form 
                  key="shipping"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-6"
                  id="checkout-form"
                >
                  <p className="text-xs text-[#c4c7c7] font-sans leading-relaxed">
                    Completa la información de facturación para recibir tus archivos descargables de forma instantánea.
                  </p>

                  <div className="space-y-4 font-sans">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono font-bold text-[#c4c7c7] tracking-widest uppercase">
                        NOMBRE DE TITULAR
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingForm.nombre}
                        onChange={(e) => setShippingForm({ ...shippingForm, nombre: e.target.value })}
                        placeholder="Ej. Juan Pérez"
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#e5e2e1] focus:border-[#a148fa] outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono font-bold text-[#c4c7c7] tracking-widest uppercase">
                        CORREO ELECTRÓNICO (ENTREGA ARCHIVOS)
                      </label>
                      <input
                        type="email"
                        required
                        value={shippingForm.email}
                        onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                        placeholder="ejemplo@correo.com"
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#e5e2e1] focus:border-[#a148fa] outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono font-bold text-[#c4c7c7] tracking-widest uppercase">
                        NÚMERO DE TARJETA VIRTUAL
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        value={shippingForm.cardNumber}
                        onChange={(e) => setShippingForm({ ...shippingForm, cardNumber: e.target.value })}
                        placeholder="4111 2222 3333 4444"
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#e5e2e1] focus:border-[#a148fa] outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono font-bold text-[#c4c7c7] tracking-widest uppercase">
                          EXPIRACIÓN
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={shippingForm.cardExpiry}
                          onChange={(e) => setShippingForm({ ...shippingForm, cardExpiry: e.target.value })}
                          placeholder="MM/AA"
                          className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#e5e2e1] focus:border-[#a148fa] outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono font-bold text-[#c4c7c7] tracking-widest uppercase">
                          CVV/CVC
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={4}
                          value={shippingForm.cardCvc}
                          onChange={(e) => setShippingForm({ ...shippingForm, cardCvc: e.target.value })}
                          placeholder="123"
                          className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#e5e2e1] focus:border-[#a148fa] outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 space-y-3 font-sans text-xs">
                    <div className="flex justify-between font-bold">
                      <span>Total Real de la Transacción:</span>
                      <span className="text-[#dcb8ff]">${total}</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="flex-1 py-4 border border-white/10 hover:bg-white/5 text-xs font-mono font-bold text-white rounded-xl cursor-pointer"
                    >
                      VOLVER AL CARRITO
                    </button>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="flex-1 btn-premium bg-gradient-to-r from-[#a148fa] to-[#480081] text-white py-4 rounded-xl font-mono text-xs font-bold tracking-widest hover:scale-105 hover:shadow-[0_0_20px_rgba(161,72,250,0.4)] disabled:opacity-50 cursor-pointer"
                    >
                      {isProcessing ? 'AUTORIZANDO...' : 'PAGAR DE UNA'}
                    </button>
                  </div>
                </motion.form>
              )}

              {checkoutStep === 'success' && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-8"
                  id="checkout-success-panel"
                >
                  <div className="w-16 h-16 bg-[#130029] border-2 border-[#a148fa] text-[#dcb8ff] rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(161,72,250,0.3)]">
                    <ShieldCheck className="w-8 h-8 text-[#dcb8ff]" />
                  </div>

                  <h3 className="text-2xl font-bold font-display text-slate-100">
                    ¡Compra Exitosa!
                  </h3>
                  
                  <p className="text-xs text-[#c4c7c7] font-sans leading-relaxed">
                    Hemos procesado tu pago de forma segura. Tus licencias y archivos han sido generados y enviados a <strong className="text-white">{shippingForm.email}</strong>.
                  </p>

                  <div className="bg-[#181818]/80 p-4 rounded-xl border border-white/5 text-left space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#dcb8ff]">
                      <Sparkles className="w-4 h-4 text-[#a148fa]" />
                      DESCARGAS DISPONIBLES AHORA:
                    </div>

                    <div className="space-y-2">
                      {cart.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-1 border-b border-white/5 last:border-0 text-xs">
                          <span className="truncate pr-4 font-sans font-medium text-slate-200">
                            {item.beat.title} - {item.license.name}
                          </span>
                          <a 
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              alert(`Iniciando descarga virtual del paquete completo ZIP para: ${item.beat.title} (${item.license.name})`);
                            }}
                            className="p-1 px-2.5 bg-white/5 border border-white/10 text-[9px] hover:bg-[#a148fa]/10 hover:text-[#dcb8ff] text-[#c4c7c7] rounded hover:border-[#a148fa]/30 transition-all font-mono font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Download className="w-3 h-3" />
                             ZIP
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleResetCart}
                    className="w-full btn-premium bg-gradient-to-r from-[#a148fa] to-[#480081] text-white py-4 rounded-xl font-mono text-xs font-bold tracking-widest hover:scale-105 hover:shadow-[0_0_20px_rgba(161,72,250,0.4)] transition-all cursor-pointer"
                    id="cart-btn-done"
                  >
                    CONTINUAR NAVEGANDO
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
