import { useEffect, useRef, useState } from 'react';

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

export default function AgentIdentitySection() {
  const { ref, visible } = useReveal();

  return (
    <section className="py-28 md:py-40" ref={ref}>
      <div className="kin-container">
        {/* Editorial 2-col layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">

          {/* Left — large index number */}
          <div
            className={`md:col-span-3 transition-all duration-900 delay-100 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <span
              className="font-bold text-kin-navy select-none leading-none"
              style={{ fontSize: 'clamp(6rem, 14vw, 14rem)', opacity: 0.07 }}
              aria-hidden="true"
            >
              01
            </span>
          </div>

          {/* Right — editorial content */}
          <div
            className={`md:col-span-9 transition-all duration-900 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kin-steel mb-6">
              Nuestra Identidad
            </p>

            {/* Pull quote — the brand tagline displayed large */}
            <blockquote
              className="font-light text-kin-navy leading-[1.15] mb-8"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.8rem)' }}
            >
              El lujo trasciende
              <br />
              <em className="not-italic font-semibold">lo material</em> y se convierte
              <br />
              en una experiencia de vida.
            </blockquote>

            <div className="kin-divider mb-8 max-w-md" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              <div>
                <p className="text-kin-navy font-medium mb-1.5">Confidencialidad</p>
                <p className="text-sm text-kin-muted leading-relaxed">
                  Cada transacción es tratada con discreción absoluta. Tu privacidad
                  es nuestra responsabilidad.
                </p>
              </div>
              <div>
                <p className="text-kin-navy font-medium mb-1.5">Integridad</p>
                <p className="text-sm text-kin-muted leading-relaxed">
                  Asesores certificados SEP-CONOCER. Transparencia en cada paso
                  del proceso inmobiliario.
                </p>
              </div>
              <div>
                <p className="text-kin-navy font-medium mb-1.5">Excelencia</p>
                <p className="text-sm text-kin-muted leading-relaxed">
                  Selección curada de propiedades en las zonas más relevantes
                  de Tijuana: Río, Playas, Toreo y más.
                </p>
              </div>
              <div>
                <p className="text-kin-navy font-medium mb-1.5">Acompañamiento</p>
                <p className="text-sm text-kin-muted leading-relaxed">
                  Desde la búsqueda hasta la escritura: gestión administrativa
                  y apoyo en financiamiento hipotecario.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
