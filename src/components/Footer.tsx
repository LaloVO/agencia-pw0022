import { Link } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const { user, site } = useSiteUser();
  const logoName = site?.site_name ?? 'Agencia';
  const whatsapp = user?.telefono_usuario
    ? `https://wa.me/${user.telefono_usuario.replace(/\D/g, '')}?text=Hola, me interesa conocer propiedades disponibles.`
    : 'https://wa.me/526641234567';

  return (
    <footer className="pt-20 pb-10">
      <div className="kin-container">
        <div className="kin-divider mb-14" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-14">
          {/* Brand col */}
          <div>
            <img
              src={site?.theme_config?.logo ?? '/agent-avatar.svg'}
              alt={logoName}
              className="h-9 w-auto mb-5"
              style={{ mixBlendMode: 'multiply' }}
            />
            <p className="text-sm text-kin-muted leading-relaxed max-w-xs">
              El lujo trasciende lo material y se convierte en una experiencia de vida.
            </p>
          </div>

          {/* Navigation col */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-kin-steel mb-5">
              Navegación
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: '/',                  label: 'Inicio' },
                { href: '/mapa',              label: 'Explorar Mapa' },
                { href: '/propiedades',        label: 'Propiedades' },
                { href: '/solicita-inmueble',  label: 'Búsqueda Inteligente' },
              ].map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="text-sm text-kin-muted hover:text-kin-navy transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact col */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-kin-steel mb-5">
              Contacto
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5 text-sm text-kin-muted">
                <MapPin size={14} className="mt-0.5 shrink-0 text-kin-steel" />
                <span>Tijuana, Baja California — Zona Río · Playas · Toreo</span>
              </div>
              {user?.telefono_usuario && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-kin-muted hover:text-kin-navy transition-colors"
                >
                  <Phone size={14} className="text-kin-steel shrink-0" />
                  {user.telefono_usuario}
                </a>
              )}
              {user?.email_usuario && (
                <a
                  href={`mailto:${user.email_usuario}`}
                  className="flex items-center gap-2.5 text-sm text-kin-muted hover:text-kin-navy transition-colors"
                >
                  <Mail size={14} className="text-kin-steel shrink-0" />
                  {user.email_usuario}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="kin-divider mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-kin-muted">
          <span>© {new Date().getFullYear()} {logoName}. Todos los derechos reservados.</span>
          <span className="opacity-60">Agencia inmobiliaria certificada · Tijuana, México</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
