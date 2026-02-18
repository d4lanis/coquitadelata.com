import { motion } from 'framer-motion';
import { Search, Lightbulb, Rocket, BarChart2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: <Search size={24} />,
    title: 'Descubrimiento',
    description:
      'Nos sumergimos en tu marca, tu audiencia y tu competencia. Entendemos tu mundo antes de proponer cualquier cosa.',
    color: '#7C3AED',
  },
  {
    number: '02',
    icon: <Lightbulb size={24} />,
    title: 'Estrategia',
    description:
      'Diseñamos un plan claro, con objetivos medibles y tácticas específicas para tu industria y presupuesto.',
    color: '#F472B6',
  },
  {
    number: '03',
    icon: <Rocket size={24} />,
    title: 'Ejecución',
    description:
      'Creamos, publicamos y gestionamos. Contenido, campañas y comunidad — todo con calidad y consistencia.',
    color: '#22C55E',
  },
  {
    number: '04',
    icon: <BarChart2 size={24} />,
    title: 'Optimización',
    description:
      'Medimos todo, aprendemos rápido y ajustamos. Tus resultados mejoran con cada ciclo.',
    color: '#F59E0B',
  },
];

export const Process = () => {
  return (
    <section id="proceso" className="py-28 bg-[#080810] relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED]/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F472B6]/10 text-[#F472B6] border border-[#F472B6]/20 mb-4 tracking-widest uppercase">
            Proceso
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Cómo{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F472B6, #7C3AED)' }}
            >
              trabajamos
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-xl mx-auto">
            Un proceso probado que convierte ideas en resultados reales.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#7C3AED] via-[#F472B6] via-[#22C55E] to-[#F59E0B] opacity-30" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number circle */}
                <div
                  className="relative w-24 h-24 rounded-full flex items-center justify-center mb-6 border-2"
                  style={{
                    borderColor: step.color,
                    backgroundColor: `${step.color}12`,
                    boxShadow: `0 0 30px ${step.color}25`,
                  }}
                >
                  <div style={{ color: step.color }}>{step.icon}</div>
                  <span
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number.slice(1)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
