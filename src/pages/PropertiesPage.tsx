import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { Search } from 'lucide-react';

const PropertiesPage = () => {
  const { properties, isLoading } = useProperties({ limit: 50 });
  const [query, setQuery] = useState('');
  const [accion, setAccion] = useState<'' | '1' | '2'>('');

  const filtered = properties.filter((p) => {
    if (accion && p.id_tipo_accion !== parseInt(accion)) return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        p.nombre.toLowerCase().includes(q) ||
        (p.colonia ?? '').toLowerCase().includes(q) ||
        (p.tipo ?? '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Propiedades — Agencia</title>
        <meta name="description" content="Portafolio completo de propiedades disponibles en Tijuana. Casas, departamentos, locales y terrenos en venta y renta." />
      </Helmet>

      <Navbar />

      <main className="pt-24 pb-24 min-h-screen">
        <div className="kin-container">

          {/* Header */}
          <div className="mb-12 relative">
            <span
              className="absolute select-none pointer-events-none font-bold text-kin-navy leading-none right-0 top-1/2 -translate-y-1/2"
              style={{ fontSize: 'clamp(6rem, 18vw, 22rem)', opacity: 0.04 }}
              aria-hidden="true"
            >
              K
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kin-steel mb-3">
              Portafolio
            </p>
            <h1
              className="font-light text-kin-navy leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
            >
              Propiedades <span className="font-semibold">disponibles</span>
            </h1>
          </div>

          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <div
              className="flex items-center gap-2.5 flex-1 backdrop-blur-xl border rounded-full px-4 py-3"
              style={{ background: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.75)' }}
            >
              <Search size={15} className="text-kin-steel shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre, colonia o tipo…"
                className="flex-1 bg-transparent text-sm text-kin-navy placeholder:text-kin-muted outline-none"
              />
            </div>
            <div className="flex gap-2">
              {(['', '1', '2'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setAccion(v)}
                  className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    accion === v
                      ? 'bg-kin-navy text-white'
                      : 'border border-kin-border text-kin-muted hover:border-kin-steel hover:text-kin-navy'
                  }`}
                >
                  {v === '' ? 'Todos' : v === '1' ? 'Venta' : 'Renta'}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <p className="text-xs text-kin-muted mb-6">
            {isLoading ? 'Cargando…' : `${filtered.length} propiedad${filtered.length !== 1 ? 'es' : ''}`}
          </p>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="kin-glass h-72 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="text-6xl font-bold text-kin-navy/5 mb-4 select-none">K</span>
              <p className="text-kin-muted text-sm">Sin resultados para tu búsqueda</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default PropertiesPage;
