import { Link } from 'react-router-dom';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  className?: string;
  variant?: 'full' | 'compact';
}

export default function PropertyCard({ property, className = '', variant = 'full' }: PropertyCardProps) {
  const image = property.imagenes_propiedades?.[0]?.image_url;
  const accion = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';

  if (variant === 'compact') {
    return (
      <Link
        to={`/properties/${property.id}`}
        className={`group flex gap-3 kin-glass p-3 rounded-2xl transition-all duration-300 hover:shadow-card hover:scale-[1.01] ${className}`}
      >
        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-kin-border/30">
          {image ? (
            <img
              src={image}
              alt={property.nombre}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-2xl font-bold text-kin-navy/10 select-none">K</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-medium text-kin-steel uppercase tracking-wider mb-0.5">
            {property.tipo ?? 'Propiedad'} · {accion}
          </p>
          <h3 className="text-sm font-semibold text-kin-navy leading-snug line-clamp-2 mb-1 group-hover:text-kin-steel transition-colors">
            {property.nombre}
          </h3>
          {property.colonia && (
            <p className="text-xs text-kin-muted flex items-center gap-1 mb-1">
              <MapPin size={10} className="text-kin-steel shrink-0" />
              {property.colonia}
            </p>
          )}
          <p className="text-sm font-semibold text-kin-navy">{formatPrice(property.precio)}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/properties/${property.id}`}
      className={`group block kin-glass overflow-hidden transition-all duration-500 hover:scale-[1.015] hover:shadow-elegant ${className}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl h-52 md:h-60 bg-kin-border/30">
        {image ? (
          <img
            src={image}
            alt={property.nombre}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl font-bold text-kin-navy/10 select-none">K</span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-semibold tracking-wide text-white bg-kin-navy/80 backdrop-blur-md rounded-full">
            {accion}
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-kin-navy/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 pt-3.5">
        <p className="text-xs font-medium text-kin-steel uppercase tracking-widest mb-1">
          {property.tipo ?? 'Propiedad'}
        </p>
        <h3 className="font-semibold text-kin-navy text-sm md:text-base leading-snug line-clamp-2 mb-2 group-hover:text-kin-steel transition-colors">
          {property.nombre}
        </h3>

        {property.colonia && (
          <div className="flex items-center gap-1.5 text-xs text-kin-muted mb-3">
            <MapPin size={11} className="text-kin-steel shrink-0" />
            {property.colonia}
          </div>
        )}

        <div className="flex items-center gap-3 text-xs text-kin-muted mb-3">
          {property.habitaciones != null && property.habitaciones > 0 && (
            <span className="flex items-center gap-1">
              <Bed size={12} className="text-kin-steel" /> {property.habitaciones}
            </span>
          )}
          {property.banios != null && property.banios > 0 && (
            <span className="flex items-center gap-1">
              <Bath size={12} className="text-kin-steel" /> {property.banios}
            </span>
          )}
          {property.area != null && property.area > 0 && (
            <span className="flex items-center gap-1">
              <Square size={12} className="text-kin-steel" /> {property.area} m²
            </span>
          )}
        </div>

        <div className="kin-divider mb-3" />
        <p className="font-semibold text-kin-navy text-base">
          {formatPrice(property.precio)}
        </p>
      </div>
    </Link>
  );
}
