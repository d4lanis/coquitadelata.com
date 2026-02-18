import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', brand: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', brand: '', message: '' });
  };

  return (
    <section id="contacto" className="py-28 bg-[#080810] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[#7C3AED]/15 text-[#A78BFA] border border-[#7C3AED]/25 mb-4 tracking-widest uppercase">
                Contacto
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Hablemos de{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(135deg, #7C3AED, #F472B6)' }}
                >
                  tu marca
                </span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed">
                Cuéntanos sobre tu proyecto. Respondemos en menos de 24 horas.
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              {[
                { icon: <Mail size={18} />, label: 'hola@coquitadelata.com', color: '#7C3AED' },
                { icon: <Phone size={18} />, label: '+52 55 1234 5678', color: '#F472B6' },
                { icon: <MapPin size={18} />, label: 'Ciudad de México, México', color: '#22C55E' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <span className="text-[#D4D4D8] text-sm">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Social media */}
            <div>
              <p className="text-[#A1A1AA] text-sm mb-4 font-medium">Síguenos en redes</p>
              <div className="flex gap-3">
                {[
                  { icon: <Instagram size={18} />, label: 'Instagram', href: '#' },
                  { icon: <Facebook size={18} />, label: 'Facebook', href: '#' },
                  { icon: <Linkedin size={18} />, label: 'LinkedIn', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl bg-[#111118] border border-white/5 flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/10 transition-all duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-[#111118] border border-white/5 rounded-3xl p-8 flex flex-col gap-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-sm font-medium text-[#D4D4D8]">
                    Nombre <span className="text-[#F472B6]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Tu nombre"
                    className="px-4 py-3 rounded-xl bg-[#0B0B0F] border border-white/8 text-white placeholder-[#52525B] text-sm focus:outline-none focus:border-[#7C3AED]/60 focus:ring-1 focus:ring-[#7C3AED]/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-sm font-medium text-[#D4D4D8]">
                    Email <span className="text-[#F472B6]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="tu@email.com"
                    className="px-4 py-3 rounded-xl bg-[#0B0B0F] border border-white/8 text-white placeholder-[#52525B] text-sm focus:outline-none focus:border-[#7C3AED]/60 focus:ring-1 focus:ring-[#7C3AED]/30 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-brand" className="text-sm font-medium text-[#D4D4D8]">
                  Nombre de tu marca
                </label>
                <input
                  id="contact-brand"
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="¿Cómo se llama tu marca?"
                  className="px-4 py-3 rounded-xl bg-[#0B0B0F] border border-white/8 text-white placeholder-[#52525B] text-sm focus:outline-none focus:border-[#7C3AED]/60 focus:ring-1 focus:ring-[#7C3AED]/30 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-sm font-medium text-[#D4D4D8]">
                  Cuéntanos <span className="text-[#F472B6]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="¿Qué quieres lograr con tu marca? ¿Cuál es tu mayor reto de marketing?"
                  className="px-4 py-3 rounded-xl bg-[#0B0B0F] border border-white/8 text-white placeholder-[#52525B] text-sm focus:outline-none focus:border-[#7C3AED]/60 focus:ring-1 focus:ring-[#7C3AED]/30 transition-all resize-none"
                />
              </div>

              <button
                id="contact-submit"
                type="submit"
                className="group flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-[#22C55E] text-black font-bold text-sm hover:bg-[#16A34A] transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-[#22C55E]/20 mt-1"
              >
                {sent ? (
                  '¡Mensaje enviado! 🎉'
                ) : (
                  <>
                    Enviar mensaje
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <p className="text-xs text-[#52525B] text-center">
                Respondemos en menos de 24 horas. Sin spam, prometido.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
