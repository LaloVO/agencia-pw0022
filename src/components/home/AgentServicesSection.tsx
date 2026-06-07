import { useEffect, useRef, useState } from 'react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const SERVICES = [
  {
    index: '01',
    title: 'Compra',
    description:
      'Acompañamos cada etapa: búsqueda personalizada, visitas guiadas, evaluación de la propiedad y cierre seguro. Nuestros asesores conocen cada colonia de Tijuana a profundidad.',
  },
  {
    index: '02',
    title: 'Venta',
    description:
      'Estrategia de comercialización, avalúo de mercado y difusión en los canales adecuados. Vendemos con precio justo y en los tiempos correctos.',
  },
  {
    index: '03',
    title: 'Inversión',
    description:
      'Identificamos propiedades con alto potencial de plusvalía o rendimiento en renta. Tijuana es una plaza con crecimiento sostenido y demanda real.',
  },
];

export default function AgentServicesSection() {
  const { ref, visible } = useReveal();

  return (
    <section className="py-24 md:py-36" ref={ref}>
      <div className="kin-container">

        {/* Section header */}
        <div
          className={`mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kin-steel mb-3">
            Servicios
          </p>
          <h2
            className="font-light text-kin-navy max-w-lg leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            Lo que hacemos <span className="font-semibold">por ti</span>
          </h2>
        </div>

        {/* Hairline columns — P53c */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.index}
              className={`py-10 transition-all duration-700 ${
                i < 2 ? 'md:pr-10 md:border-r md:border-kin-border/60' : 'md:pl-10'
              } ${i > 0 ? 'md:pl-10' : ''} ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Index number — very faint, large */}
              <span
                className="block font-bold text-kin-steel leading-none mb-5 select-none"
                style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', opacity: 0.18 }}
                aria-hidden="true"
              >
                {s.index}
              </span>

              <div className="kin-divider mb-5 max-w-[3rem]" style={{ background: '#6A96B5', opacity: 0.5 }} />

              <h3 className="font-semibold text-kin-navy text-xl mb-3">
                {s.title}
              </h3>
              <p className="text-sm text-kin-muted leading-relaxed">
                {s.description}
              </p>

              {/* Mobile divider between items */}
              {i < 2 && (
                <div className="md:hidden kin-divider mt-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
