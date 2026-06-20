import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre || !formData.email || !formData.mensaje) return;

    setLoading(true);
    // Simulate real network submission delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ nombre: '', email: '', mensaje: '' });
    }, 1200);
  };

  return (
    <section className="py-24 bg-[#141313] relative border-t border-white/5" id="contact">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="bg-[#181818]/60 max-w-4xl mx-auto rounded-3xl p-8 md:p-16 border border-white/10 overflow-hidden relative backdrop-blur-xl">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            
            {/* Info panel */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest text-[#a148fa] uppercase mb-4 block">CREA TU HIT</span>
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight font-display text-slate-100">
                  Hablemos sobre tu próximo éxito.
                </h2>
                <p className="text-[#c4c7c7] mb-8 font-light">
                  ¿Buscas algo específico para tu álbum, una mezcla profesional o una producción exclusiva personalizada? Déjame un mensaje y empecemos a crear algo legendario.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <span className="w-12 h-12 rounded-full bg-[#130029] border border-[#a148fa]/20 flex items-center justify-center text-[#dcb8ff] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </span>
                  <span className="text-[#e5e2e1] text-sm font-mono">contacto@carzeboss.com</span>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <span className="w-12 h-12 rounded-full bg-[#130029] border border-[#a148fa]/20 flex items-center justify-center text-[#dcb8ff] group-hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <span className="text-[#e5e2e1] text-sm font-mono">Studio City, HQ</span>
                </div>
              </div>
            </div>

            {/* Form panel */}
            <div className="relative">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                    id="contact-form"
                  >
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-[#c4c7c7] tracking-widest block uppercase font-bold">
                        NOMBRE COMPLETO
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="w-full bg-black/20 border-b border-white/10 focus:border-[#a148fa] focus:ring-0 transition-all px-2 py-3 text-[#e5e2e1] placeholder-white/20 rounded-md"
                        placeholder="Escribe tu nombre..."
                        id="form-input-name"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-[#c4c7c7] tracking-widest block uppercase font-bold">
                        CORREO ELECTRÓNICO
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black/20 border-b border-white/10 focus:border-[#a148fa] focus:ring-0 transition-all px-2 py-3 text-[#e5e2e1] placeholder-white/20 rounded-md"
                        placeholder="tu@email.com"
                        id="form-input-email"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-[#c4c7c7] tracking-widest block uppercase font-bold">
                        TU MENSAJE
                      </label>
                      <textarea
                        required
                        value={formData.mensaje}
                        onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                        rows={4}
                        className="w-full bg-black/20 border-b border-white/10 focus:border-[#a148fa] focus:ring-0 transition-all px-2 py-3 text-[#e5e2e1] placeholder-white/20 rounded-md"
                        placeholder="Cuéntame sobre tu proyecto..."
                        id="form-input-message"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-premium w-full bg-gradient-to-r from-[#a148fa] to-[#480081] text-white py-4 rounded-lg font-mono text-xs font-bold tracking-widest hover:scale-105 hover:shadow-[0_0_20px_rgba(161,72,250,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      id="form-btn-submit"
                    >
                      <Send className="w-4 h-4" />
                      {loading ? 'ENVIANDO...' : 'ENVIAR MENSAJE'}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center p-8 bg-[#130029]/80 rounded-2xl border border-[#a148fa]/30 min-h-[350px] shadow-[0_0_40px_rgba(161,72,250,0.2)]"
                    id="contact-success-screen"
                  >
                    <CheckCircle className="w-16 h-16 text-[#dcb8ff] mb-6 animate-bounce" />
                    <h3 className="text-2xl font-bold font-display text-slate-100 mb-3">
                      ¡Mensaje enviado exitosamente!
                    </h3>
                    <p className="text-[#c4c7c7] text-sm font-sans mb-6">
                      Gracias por contactarte. Carze Boss revisará tus detalles y se comunicará contigo vía email en menos de 24 horas.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-xs font-mono text-white transition-all cursor-pointer"
                      id="form-btn-reset"
                    >
                      Enviar otro mensaje
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
