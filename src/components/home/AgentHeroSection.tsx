import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, MapPin } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';
import { useNavigate } from 'react-router-dom';

const ZONES = ['Zona Río', 'Playas', 'Toreo', 'La Cacho', 'Agua Caliente', 'Los Olivos'];

export default function AgentHeroSection() {
  const { user, site } = useSiteUser();
  const [visible, setVisible] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/mapa?q=${encodeURIComponent(searchQ)}`);
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[72px]"
    >
      {/* Ghost "K" lettermark — immersive background element */}
      <span
        className="absolute select-none pointer-events-none font-bold text-kin-navy leading-none"
        style={{
          fontSize: 'clamp(16rem, 38vw, 58rem)',
          opacity: 0.038,
          right: '-4vw',
          top: '50%',
          transform: 'translateY(-52%)',
        }}
        aria-hidden="true"
      >
        K
      </span>

      {/* Radial soft glow — cold blue, subtle */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '70vw',
          height: '70vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(106,150,181,0.08) 0%, transparent 70%)',
          top: '10%',
          left: '-20%',
        }}
        aria-hidden="true"
      />

      <div className="kin-container relative z-10">
        <div className="max-w-3xl">
          {/* Zones micro-caption */}
          <div
            className={`flex items-center gap-2 mb-8 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <MapPin size={12} className="text-kin-steel" />
            <span className="text-xs font-medium tracking-[0.18em] text-kin-muted uppercase">
              {ZONES.join(' · ')}
            </span>
          </div>

          {/* Main headline */}
          <h1
            className={`font-sans font-light text-kin-navy leading-[1.1] mb-6 transition-all duration-900 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ fontSize: 'clamp(2.8rem, 6.5vw, 6.5rem)' }}
          >
            El lujo trasciende
            <br />
            <span className="font-semibold">lo material.</span>
          </h1>

          {/* Tagline */}
          <p
            className={`text-kin-muted font-light leading-relaxed mb-10 max-w-xl transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)' }}
          >
            Se convierte en una experiencia de vida. Propiedades exclusivas en Tijuana,
            curadas con confidencialidad, integridad y excelencia.
          </p>

          {/* Search bar — glass pill */}
          <form
            onSubmit={handleSearch}
            className={`flex items-center gap-3 backdrop-blur-xl border rounded-full px-4 py-3 mb-8 max-w-lg transition-all duration-700 delay-400 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{
              background: 'rgba(255,255,255,0.62)',
              borderColor: 'rgba(255,255,255,0.80)',
              boxShadow: '0 8px 32px rgba(15,26,39,0.07)',
            }}
          >
            <Search size={16} className="text-kin-steel shrink-0" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Buscar colonia, tipo, zona…"
              className="flex-1 bg-transparent text-sm text-kin-navy placeholder:text-kin-muted outline-none"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 bg-kin-navy text-white text-xs font-medium rounded-full transition-all hover:bg-kin-navy/80 hover:scale-[0.97]"
            >
              Buscar
            </button>
          </form>

          {/* CTA pair */}
          <div
            className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Link
              to="/mapa"
              className="flex items-center gap-2 px-7 py-3.5 bg-kin-navy text-white text-sm font-medium rounded-full transition-all duration-200 hover:bg-kin-navy/80 hover:scale-[0.98]"
            >
              Explorar Propiedades
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/solicita-inmueble"
              className="flex items-center gap-2 px-7 py-3.5 border border-kin-border text-kin-navy text-sm font-medium rounded-full transition-all duration-200 hover:border-kin-steel hover:text-kin-steel hover:scale-[0.98]"
            >
              Búsqueda Inteligente
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(234,238,243,0.5))' }}
        aria-hidden="true"
      />
    </section>
  );
}
