import { Instagram, Facebook, Linkedin, Heart } from 'lucide-react';

const footerLinks = [
  {
    title: 'Servicios',
    links: ['Estrategia Digital', 'Contenido Creativo', 'Publicidad Digital', 'Gestión de Redes', 'Producción Visual'],
  },
  {
    title: 'Empresa',
    links: ['Nosotros', 'Proceso', 'Resultados', 'Blog', 'Contacto'],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-[#060609] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <a href="#" className="flex items-center gap-2 w-fit">
              <span className="text-2xl font-black tracking-tight">
                <span className="text-white">Coquita</span>
                <span className="text-[#7C3AED]"> de Lata</span>
              </span>
              <span className="text-[#F472B6] text-2xl">✦</span>
            </a>
            <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-xs">
              Agencia de marketing creativa y moderna. Hacemos que tu marca destaque, se recuerde y convierta.
            </p>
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
                  className="w-10 h-10 rounded-xl bg-[#111118] border border-white/5 flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#7C3AED]/40 hover:bg-[#7C3AED]/10 transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {footerLinks.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#A1A1AA] text-sm hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#52525B] text-xs">
            © {new Date().getFullYear()} Coquita de Lata. Todos los derechos reservados.
          </p>
          <p className="text-[#52525B] text-xs flex items-center gap-1">
            Hecho con <Heart size={12} className="text-[#F472B6]" /> en México
          </p>
        </div>
      </div>
    </footer>
  );
};
