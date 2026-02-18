import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Zap } from 'lucide-react';

const floatVariants = {
  animate: {
    y: [0, -18, 0],
    rotate: [0, 2, -2, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    } as const,
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const badges = [
  { icon: <Sparkles size={14} />, label: 'Creativa' },
  { icon: <TrendingUp size={14} />, label: 'Estratégica' },
  { icon: <Zap size={14} />, label: 'Memorable' },
];

export const Hero = () => {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0B0B0F]"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#F472B6]/15 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/5 rounded-full blur-[150px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left — Content */}
        <div className="flex flex-col gap-6">
          {/* Badges */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2"
          >
            {badges.map((b) => (
              <span
                key={b.label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#7C3AED]/15 text-[#A78BFA] border border-[#7C3AED]/25"
              >
                {b.icon}
                {b.label}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
          >
            Marketing que{' '}
            <span className="relative">
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #7C3AED, #F472B6)' }}
              >
                no pasa
              </span>
            </span>
            <br />
            <span className="text-white">desapercibido.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={0.2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg text-[#A1A1AA] leading-relaxed max-w-lg"
          >
            Estrategias, contenido y publicidad digital diseñadas para marcas
            que quieren{' '}
            <span className="text-white font-medium">destacar en serio.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={0.3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="#contacto"
              id="hero-cta-primary"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#22C55E] text-black font-bold text-sm hover:bg-[#16A34A] transition-all duration-200 hover:scale-105 shadow-xl shadow-[#22C55E]/25"
            >
              Trabajemos juntos
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#servicios"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-white font-semibold text-sm hover:bg-white/5 hover:border-white/30 transition-all duration-200"
            >
              Ver servicios
            </a>
          </motion.div>

          {/* Social proof mini */}
          <motion.div
            custom={0.4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-4 pt-4"
          >
            <div className="flex -space-x-2">
              {['#7C3AED', '#F472B6', '#22C55E', '#F59E0B'].map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#0B0B0F] flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: color }}
                >
                  {['M', 'A', 'R', 'K'][i]}
                </div>
              ))}
            </div>
            <p className="text-sm text-[#A1A1AA]">
              <span className="text-white font-semibold">+50 marcas</span> confían en nosotros
            </p>
          </motion.div>
        </div>

        {/* Right — Mascot / Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-center relative"
        >
          {/* Glow ring */}
          <div className="absolute w-72 h-72 rounded-full bg-gradient-to-br from-[#7C3AED]/30 to-[#F472B6]/20 blur-2xl" />

          {/* Mascot SVG illustration */}
          <motion.div
            variants={shouldReduce ? {} : floatVariants}
            animate="animate"
            className="relative z-10"
          >
            <svg
              width="320"
              height="380"
              viewBox="0 0 320 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-2xl"
            >
              {/* Can body */}
              <ellipse cx="160" cy="100" rx="90" ry="22" fill="#1A1A2E" />
              <rect x="70" y="100" width="180" height="200" fill="url(#canGradient)" rx="4" />
              <ellipse cx="160" cy="300" rx="90" ry="22" fill="#111128" />

              {/* Can label band */}
              <rect x="70" y="155" width="180" height="90" fill="url(#labelGradient)" />

              {/* Label text */}
              <text x="160" y="195" textAnchor="middle" fill="white" fontSize="13" fontWeight="800" fontFamily="Poppins, sans-serif">COQUITA</text>
              <text x="160" y="213" textAnchor="middle" fill="#F472B6" fontSize="10" fontWeight="600" fontFamily="Poppins, sans-serif">de Lata</text>
              <text x="160" y="232" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7" fontFamily="Poppins, sans-serif">MARKETING CREATIVO</text>

              {/* Stars on label */}
              <text x="90" y="200" fill="#F472B6" fontSize="10">✦</text>
              <text x="220" y="200" fill="#22C55E" fontSize="10">✦</text>

              {/* Can top ring */}
              <ellipse cx="160" cy="100" rx="90" ry="22" fill="none" stroke="#7C3AED" strokeWidth="2" />
              <ellipse cx="160" cy="300" rx="90" ry="22" fill="none" stroke="#5B21B6" strokeWidth="1.5" />

              {/* Pull tab */}
              <rect x="148" y="82" width="24" height="8" rx="4" fill="#A78BFA" />
              <rect x="158" y="72" width="8" height="14" rx="4" fill="#7C3AED" />

              {/* Eyes */}
              <circle cx="135" cy="130" r="16" fill="white" />
              <circle cx="185" cy="130" r="16" fill="white" />
              <circle cx="139" cy="132" r="9" fill="#1A1A2E" />
              <circle cx="189" cy="132" r="9" fill="#1A1A2E" />
              {/* Eye shine */}
              <circle cx="142" cy="128" r="3.5" fill="white" />
              <circle cx="192" cy="128" r="3.5" fill="white" />
              {/* Pupils */}
              <circle cx="140" cy="133" r="4" fill="#7C3AED" />
              <circle cx="190" cy="133" r="4" fill="#7C3AED" />

              {/* Smile */}
              <path d="M 140 148 Q 160 162 180 148" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" fill="none" />

              {/* Rosy cheeks */}
              <ellipse cx="120" cy="148" rx="10" ry="6" fill="#F472B6" opacity="0.35" />
              <ellipse cx="200" cy="148" rx="10" ry="6" fill="#F472B6" opacity="0.35" />

              {/* Arms */}
              {/* Left arm */}
              <path d="M 70 200 Q 30 190 20 220 Q 15 240 35 245" stroke="#7C3AED" strokeWidth="12" strokeLinecap="round" fill="none" />
              {/* Left hand */}
              <circle cx="35" cy="248" r="12" fill="#A78BFA" />
              <text x="29" y="253" fill="white" fontSize="12">👋</text>

              {/* Right arm */}
              <path d="M 250 200 Q 290 190 300 220 Q 305 240 285 245" stroke="#7C3AED" strokeWidth="12" strokeLinecap="round" fill="none" />
              {/* Right hand holding star */}
              <circle cx="285" cy="248" r="12" fill="#A78BFA" />
              <text x="279" y="253" fill="white" fontSize="12">⭐</text>

              {/* Legs */}
              <path d="M 130 320 Q 120 350 110 370" stroke="#5B21B6" strokeWidth="14" strokeLinecap="round" fill="none" />
              <path d="M 190 320 Q 200 350 210 370" stroke="#5B21B6" strokeWidth="14" strokeLinecap="round" fill="none" />

              {/* Shoes */}
              <ellipse cx="108" cy="372" rx="18" ry="8" fill="#7C3AED" />
              <ellipse cx="212" cy="372" rx="18" ry="8" fill="#7C3AED" />

              {/* Beret / hat */}
              <ellipse cx="160" cy="82" rx="50" ry="12" fill="#7C3AED" />
              <circle cx="160" cy="72" r="30" fill="#6D28D9" />
              <circle cx="160" cy="62" r="6" fill="#F472B6" />
              {/* Hat band */}
              <rect x="130" y="78" width="60" height="8" rx="4" fill="#5B21B6" />

              {/* Sparkles around */}
              <text x="40" y="120" fill="#F472B6" fontSize="18" opacity="0.8">✦</text>
              <text x="265" y="100" fill="#22C55E" fontSize="14" opacity="0.8">✦</text>
              <text x="55" y="280" fill="#7C3AED" fontSize="12" opacity="0.6">✦</text>
              <text x="275" y="290" fill="#F472B6" fontSize="16" opacity="0.7">✦</text>

              <defs>
                <linearGradient id="canGradient" x1="70" y1="100" x2="250" y2="300" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E1E3A" />
                  <stop offset="50%" stopColor="#16163A" />
                  <stop offset="100%" stopColor="#0D0D28" />
                </linearGradient>
                <linearGradient id="labelGradient" x1="70" y1="155" x2="250" y2="245" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Floating badges around mascot */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute top-8 right-4 bg-[#111118] border border-white/10 rounded-2xl px-4 py-2.5 shadow-xl"
          >
            <p className="text-xs text-[#A1A1AA]">Campañas activas</p>
            <p className="text-xl font-bold text-[#22C55E]">+200</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-12 left-0 bg-[#111118] border border-white/10 rounded-2xl px-4 py-2.5 shadow-xl"
          >
            <p className="text-xs text-[#A1A1AA]">Satisfacción</p>
            <p className="text-xl font-bold text-[#F472B6]">98%</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#A1A1AA] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[#7C3AED] to-transparent"
        />
      </motion.div>
    </section>
  );
};
