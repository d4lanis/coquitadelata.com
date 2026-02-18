import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const CTA = () => {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 40%, #DB2777 80%, #BE185D 100%)',
        }}
      />

      {/* Overlay pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px),
            radial-gradient(circle at 80% 50%, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#F472B6]/30 rounded-full blur-[80px]" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <Sparkles size={28} className="text-white" />
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            ¿Lista para destacar{' '}
            <span className="text-[#BBF7D0]">en serio?</span>
          </h2>

          <p className="text-white/80 text-lg max-w-xl leading-relaxed">
            Cuéntanos sobre tu marca y construyamos juntos algo que la gente no pueda ignorar.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <a
              href="#contacto"
              id="cta-main-btn"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#22C55E] text-black font-bold text-base hover:bg-[#16A34A] transition-all duration-200 hover:scale-105 shadow-2xl shadow-black/30"
            >
              Empecemos hoy
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm text-white font-semibold text-base hover:bg-white/20 transition-all duration-200 border border-white/20"
            >
              Ver servicios
            </a>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-6 justify-center pt-4">
            {['Sin contratos largos', 'Resultados en 30 días', 'Equipo dedicado'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/70 text-sm">
                <span className="text-[#22C55E]">✓</span>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
