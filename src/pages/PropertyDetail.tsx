import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const waNumber = user?.telefono_usuario?.replace(/\D/g, '') ?? '';
  const waMsg = property ? encodeURIComponent(`Hola, me interesa la propiedad: ${property.nombre}`) : '';
  const waUrl = `https://wa.me/${waNumber}?text=${waMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-28 min-h-screen">
          <div className="kin-container animate-pulse space-y-6">
            <div className="h-5 bg-kin-border/40 rounded-full w-32" />
            <div className="aspect-video bg-kin-border/30 rounded-3xl" />
            <div className="h-8 bg-kin-border/40 rounded-full w-2/3" />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-28 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <span className="block text-7xl font-bold text-kin-navy/6 mb-6 select-none">K</span>
            <p className="font-light text-2xl text-kin-muted mb-4">Propiedad no encontrada</p>
            <Link to="/mapa" className="text-sm text-kin-steel hover:text-kin-navy transition-colors underline underline-offset-4">
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const mainImage = images[0]?.image_url ?? '';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const locationStr = [property.colonia, property.direccion].filter(Boolean).join(', ');

  return (
    <>
      <Helmet>
        <title>{property.nombre} — Agencia</title>
        <meta name="description" content={property.descripcion ?? property.nombre} />
      </Helmet>

      <Navbar />

      <main className="pt-24 min-h-screen pb-20">
        <div className="kin-container">
          {/* Back link */}
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 text-sm text-kin-muted hover:text-kin-navy transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver propiedades
          </Link>

          {/* Image grid */}
          {mainImage && (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 rounded-3xl overflow-hidden mb-12 h-[320px] md:h-[480px]">
              <div className="md:col-span-3 overflow-hidden">
                <img
                  src={mainImage}
                  alt={property.nombre}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              {images.length > 1 && (
                <div className="hidden md:grid md:col-span-2 grid-rows-2 gap-3">
                  {images.slice(1, 3).map((img, i) => (
                    <div key={i} className="overflow-hidden rounded-lg">
                      <img
                        src={img.image_url}
                        alt={`${property.nombre} ${i + 2}`}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: details */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="px-3.5 py-1.5 bg-kin-navy text-white text-xs font-semibold rounded-full">
                  {badge}
                </span>
                {property.tipo && (
                  <span className="px-3.5 py-1.5 border border-kin-border text-kin-muted text-xs rounded-full capitalize">
                    {property.tipo}
                  </span>
                )}
              </div>

              <h1
                className="font-light text-kin-navy leading-tight mb-4"
                style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)' }}
              >
                {property.nombre}
              </h1>

              {locationStr && (
                <p className="flex items-center gap-2 text-sm text-kin-muted mb-8">
                  <MapPin className="w-4 h-4 text-kin-steel shrink-0" />
                  {locationStr}
                </p>
              )}

              {/* Stats strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
                {[
                  { icon: Bed, val: property.habitaciones, label: 'Recámaras' },
                  { icon: Bath, val: property.banios, label: 'Baños' },
                  { icon: Square, val: property.area ? `${property.area} m²` : null, label: 'Superficie' },
                  { icon: Car, val: property.estacionamientos, label: 'Estacionamientos' },
                ].filter(s => s.val != null && s.val !== 0).map((s) => (
                  <div
                    key={s.label}
                    className="kin-glass p-4 flex flex-col items-center text-center rounded-2xl"
                  >
                    <s.icon size={18} className="text-kin-steel mb-2" />
                    <p className="font-semibold text-kin-navy text-lg leading-none mb-1">{s.val}</p>
                    <p className="text-xs text-kin-muted">{s.label}</p>
                  </div>
                ))}
              </div>

              {property.descripcion && (
                <div>
                  <div className="kin-divider mb-6" />
                  <h2 className="font-semibold text-kin-navy text-lg mb-4">Descripción</h2>
                  <p className="text-kin-muted text-sm leading-relaxed whitespace-pre-line">
                    {property.descripcion}
                  </p>
                </div>
              )}

              {/* Additional images strip */}
              {images.length > 3 && (
                <div className="mt-8">
                  <div className="kin-divider mb-6" />
                  <h2 className="font-semibold text-kin-navy text-lg mb-4">Galería</h2>
                  <div className="grid grid-cols-3 gap-2.5">
                    {images.slice(3).map((img, i) => (
                      <div key={i} className="aspect-square rounded-2xl overflow-hidden">
                        <img src={img.image_url} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: contact sticky card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 kin-glass rounded-3xl p-6">
                <p
                  className="font-semibold text-kin-navy leading-none mb-1"
                  style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}
                >
                  {formatPrice(property.precio)}
                </p>
                <p className="text-xs text-kin-muted mb-6">
                  {badge === 'Renta' ? 'por mes' : 'precio de venta'}
                </p>

                {user && (
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-kin-border/40">
                    {user.imagen_perfil_usuario ? (
                      <img
                        src={user.imagen_perfil_usuario}
                        alt={user.nombre_usuario}
                        className="w-11 h-11 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-kin-steel/20 flex items-center justify-center font-semibold text-kin-steel">
                        {user.nombre_usuario?.charAt(0) ?? 'K'}
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-kin-navy text-sm">{user.nombre_usuario}</p>
                      <p className="text-xs text-kin-muted">Asesor certificado</p>
                    </div>
                  </div>
                )}

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-medium text-sm transition-all hover:scale-[0.98] mb-3"
                >
                  <MessageCircle size={16} />
                  Consultar por WhatsApp
                </a>

                <Link
                  to="/solicita-inmueble"
                  className="flex items-center justify-center gap-2 w-full py-3.5 border border-kin-border text-kin-navy rounded-full text-sm font-medium transition-all hover:border-kin-steel hover:text-kin-steel hover:scale-[0.98]"
                >
                  Búsqueda Inteligente
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default PropertyDetail;
