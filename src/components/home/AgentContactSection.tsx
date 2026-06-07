import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';
import { ArrowRight, MessageCircle, User } from 'lucide-react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function AgentContactSection() {
  const { ref, visible } = useReveal();
  const { user, site } = useSiteUser();

  const waNumber = user?.telefono_usuario?.replace(/\D/g, '') ?? '5210000000000';
  const waLink = `https://wa.me/${waNumber}?text=Hola, me interesa conocer propiedades disponibles con Agencia.`;

  return (
    <section className="py-28 md:py-44" ref={ref}>
      <div className="kin-container">
        {/* Top divider */}
        <div className="kin-divider mb-16 md:mb-24" />

        <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-10">

          {/* Large display "Hablemos" — P53e */}
          <div
            className={`md:col-span-8 transition-all duration-1000 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kin-steel mb-6">
              Contacto
            </p>
            <h2
              className="font-light text-kin-navy leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
            >
              Hable<span className="font-semibold">mos.</span>
            </h2>
            <p className="text-kin-muted text-base leading-relaxed max-w-lg">
              Cuéntenos qué propiedad busca. Nuestros asesores le responden con opciones
              reales, disponibles ahora, en las zonas que más le interesan.
            </p>
          </div>

          {/* Right — CTA cards */}
          <div
            className={`md:col-span-4 flex flex-col gap-4 transition-all duration-900 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* WhatsApp CTA */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="kin-glass flex items-center gap-3.5 px-5 py-4 rounded-2xl group transition-all duration-300 hover:shadow-elegant hover:scale-[1.02]"
            >
              <div className="w-10 h-10 rounded-full bg-kin-navy/8 flex items-center justify-center shrink-0">
                <MessageCircle size={18} className="text-kin-steel" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-kin-muted mb-0.5">Mensaje directo</p>
                <p className="text-sm font-semibold text-kin-navy">WhatsApp</p>
              </div>
              <ArrowRight size={15} className="text-kin-muted group-hover:text-kin-steel group-hover:translate-x-1 transition-all" />
            </a>

            {/* Smart search CTA */}
            <Link
              to="/solicita-inmueble"
              className="kin-glass flex items-center gap-3.5 px-5 py-4 rounded-2xl group transition-all duration-300 hover:shadow-elegant hover:scale-[1.02]"
            >
              <div className="w-10 h-10 rounded-full bg-kin-navy/8 flex items-center justify-center shrink-0">
                <User size={18} className="text-kin-steel" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-kin-muted mb-0.5">Perfil personalizado</p>
                <p className="text-sm font-semibold text-kin-navy">Búsqueda Inteligente</p>
              </div>
              <ArrowRight size={15} className="text-kin-muted group-hover:text-kin-steel group-hover:translate-x-1 transition-all" />
            </Link>

            {/* Asesor info */}
            {user && (
              <div className="kin-glass px-5 py-4 rounded-2xl flex items-center gap-3.5">
                {user.imagen_perfil_usuario ? (
                  <img
                    src={user.imagen_perfil_usuario}
                    alt={user.nombre_usuario}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-kin-steel/20 flex items-center justify-center shrink-0">
                    <span className="text-kin-steel font-semibold text-sm">
                      {user.nombre_usuario?.charAt(0) ?? 'K'}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-xs text-kin-muted mb-0.5">Asesor certificado</p>
                  <p className="text-sm font-semibold text-kin-navy">{user.nombre_usuario}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
