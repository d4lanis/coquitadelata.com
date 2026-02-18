import { motion } from 'framer-motion';
import { Megaphone, PenTool, BarChart3, Globe, Camera, Target } from 'lucide-react';

const services = [
  {
    icon: <Target size={28} />,
    title: 'Estrategia Digital',
    description:
      'Diseñamos estrategias a medida que conectan tu marca con las personas correctas, en el momento correcto.',
    color: '#7C3AED',
    glow: 'rgba(124, 58, 237, 0.2)',
  },
  {
    icon: <PenTool size={28} />,
    title: 'Contenido Creativo',
    description:
      'Creamos contenido que detiene el scroll. Textos, visuales y videos que cuentan tu historia con personalidad.',
    color: '#F472B6',
    glow: 'rgba(244, 114, 182, 0.2)',
  },
  {
    icon: <Megaphone size={28} />,
    title: 'Publicidad Digital',
    description:
      'Campañas de paid media optimizadas para maximizar tu ROI. Meta Ads, Google Ads y más.',
    color: '#22C55E',
    glow: 'rgba(34, 197, 94, 0.2)',
  },
  {
    icon: <Globe size={28} />,
    title: 'Gestión de Redes',
    description:
      'Manejamos tus redes sociales con consistencia, creatividad y una voz que tu audiencia va a amar.',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.2)',
  },
  {
    icon: <Camera size={28} />,
    title: 'Producción Visual',
    description:
      'Fotografía, video y diseño gráfico que elevan la percepción de tu marca a otro nivel.',
    color: '#F472B6',
    glow: 'rgba(244, 114, 182, 0.2)',
  },
  {
    icon: <BarChart3 size={28} />,
    title: 'Analítica & Reportes',
    description:
      'Datos claros, decisiones inteligentes. Reportes detallados que te muestran exactamente qué está funcionando.',
    color: '#7C3AED',
    glow: 'rgba(124, 58, 237, 0.2)',
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export const Services = () => {
  return (
    <section id="servicios" className="py-28 bg-[#0B0B0F] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-[#7C3AED]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[#7C3AED]/15 text-[#A78BFA] border border-[#7C3AED]/25 mb-4 tracking-widest uppercase">
            Servicios
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Todo lo que tu marca{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #7C3AED, #F472B6)' }}
            >
              necesita
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-xl mx-auto leading-relaxed">
            Desde la estrategia hasta la ejecución. Somos el equipo creativo que tu marca estaba esperando.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              className="group relative p-7 rounded-2xl bg-[#111118] border border-white/5 hover:border-white/10 transition-all duration-300 cursor-default overflow-hidden"
              style={{
                ['--glow' as string]: service.glow,
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${service.glow} 0%, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${service.color}18`, color: service.color }}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="relative text-lg font-bold text-white mb-2">{service.title}</h3>
              <p className="relative text-sm text-[#A1A1AA] leading-relaxed">{service.description}</p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ backgroundColor: service.color }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
