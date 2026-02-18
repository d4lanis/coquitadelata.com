import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatProps {
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const useCounter = (target: number, isInView: boolean) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return count;
};

const Stat = ({ value, suffix, label, color }: StatProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useCounter(value, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center p-8 rounded-2xl bg-[#111118] border border-white/5"
    >
      <span
        className="text-5xl md:text-6xl font-black mb-2"
        style={{ color }}
      >
        +{count}{suffix}
      </span>
      <span className="text-[#A1A1AA] text-sm font-medium">{label}</span>
    </motion.div>
  );
};

const stats = [
  { value: 50, suffix: '', label: 'Marcas impulsadas', color: '#7C3AED' },
  { value: 200, suffix: '', label: 'Campañas lanzadas', color: '#F472B6' },
  { value: 98, suffix: '%', label: 'Clientes satisfechos', color: '#22C55E' },
  { value: 5, suffix: 'M', label: 'Personas alcanzadas', color: '#F59E0B' },
];

const testimonials = [
  {
    quote: 'Coquita de Lata transformó nuestra presencia digital. En 3 meses triplicamos nuestro engagement.',
    author: 'María García',
    role: 'CEO, Boutique Alma',
    color: '#7C3AED',
  },
  {
    quote: 'El equipo más creativo y comprometido con el que hemos trabajado. Los resultados hablan solos.',
    author: 'Carlos Mendoza',
    role: 'Fundador, TechStart MX',
    color: '#F472B6',
  },
  {
    quote: 'No solo hacen marketing, construyen marcas con alma. Nuestra comunidad creció 400% en 6 meses.',
    author: 'Ana López',
    role: 'Directora, Café Raíces',
    color: '#22C55E',
  },
];

export const Results = () => {
  return (
    <section id="resultados" className="py-28 bg-[#0B0B0F] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#F472B6]/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20 mb-4 tracking-widest uppercase">
            Resultados
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Números que{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #22C55E, #7C3AED)' }}
            >
              hablan
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-xl mx-auto">
            No prometemos, demostramos. Estos son los resultados reales de nuestros clientes.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative p-7 rounded-2xl bg-[#111118] border border-white/5 flex flex-col gap-4"
            >
              {/* Quote mark */}
              <span
                className="text-5xl font-black leading-none"
                style={{ color: t.color, opacity: 0.4 }}
              >
                "
              </span>
              <p className="text-[#D4D4D8] text-sm leading-relaxed -mt-4">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: t.color }}
                >
                  {t.author[0]}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.author}</p>
                  <p className="text-[#A1A1AA] text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
