import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/PropertyCard';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function AgentPropertiesSection() {
  const { ref, visible } = useReveal();
  const { properties, isLoading } = useProperties({ limit: 6 });

  return (
    <section className="py-24 md:py-36" ref={ref}>
      <div className="kin-container">

        {/* Header row */}
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kin-steel mb-3">
              Propiedades
            </p>
            <h2
              className="font-light text-kin-navy leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Disponibles ahora <span className="font-semibold">en Tijuana</span>
            </h2>
          </div>
          <Link
            to="/propiedades"
            className="flex items-center gap-2 text-sm font-medium text-kin-steel hover:text-kin-navy transition-colors group shrink-0"
          >
            Ver todas
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid — P53d Platinum Glass Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`kin-glass h-80 transition-all duration-700 ${
                  visible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-full h-full rounded-3xl bg-kin-border/20 animate-pulse" />
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-kin-muted">
            <span className="text-5xl font-bold text-kin-navy/6 mb-4 select-none">K</span>
            <p className="text-sm">Las propiedades se cargarán cuando se configure el sitio.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {properties.map((p, i) => (
              <div
                key={p.id}
                className={`transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <PropertyCard property={p} />
              </div>
            ))}
          </div>
        )}

        {/* CTA row */}
        <div
          className={`flex justify-center mt-12 transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <Link
            to="/propiedades"
            className="flex items-center gap-2 px-8 py-3.5 border border-kin-border text-kin-navy text-sm font-medium rounded-full transition-all duration-200 hover:border-kin-steel hover:text-kin-steel hover:scale-[0.98]"
          >
            Ver portafolio completo
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
