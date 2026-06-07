import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const { site } = useSiteUser();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const navLinks = [
    { href: '/',                label: 'Inicio' },
    { href: '/mapa',            label: 'Mapa' },
    { href: '/propiedades',     label: 'Propiedades' },
    { href: '/solicita-inmueble', label: 'Búsqueda Inteligente' },
  ];

  const logoName = site?.site_name ?? 'Agencia';

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 backdrop-blur-xl bg-[#EAEEF3]/80 border-b border-kin-border/40 shadow-sm'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="kin-container flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center group"
          >
            <img
              src={site?.theme_config?.logo ?? '/agent-avatar.svg'}
              alt={logoName}
              className="h-9 w-auto transition-opacity duration-200 group-hover:opacity-75"
              style={{ mixBlendMode: 'multiply' }}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  location.pathname === link.href
                    ? 'text-kin-steel'
                    : 'text-kin-muted hover:text-kin-navy'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/solicita-inmueble"
              className="flex items-center gap-2 px-5 py-2.5 bg-kin-navy text-white text-sm font-medium rounded-full transition-all duration-200 hover:bg-kin-navy/80 hover:scale-[0.98]"
            >
              <Search size={14} />
              Buscar
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-kin-border/40 transition-colors"
            aria-label="Abrir menú"
          >
            <Menu size={20} className="text-kin-navy" />
          </button>
        </div>
      </nav>

      {/* Mobile glass drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[100] flex"
          onClick={() => setDrawerOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-kin-navy/30 backdrop-blur-sm transition-opacity" />

          {/* Drawer panel */}
          <div
            className="relative ml-auto w-[80vw] max-w-sm h-full flex flex-col backdrop-blur-2xl border-l border-white/20 shadow-2xl"
            style={{ background: 'rgba(234,238,243,0.92)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-kin-border/40">
              <img
                src={site?.theme_config?.logo ?? '/agent-avatar.svg'}
                alt={logoName}
                className="h-8 w-auto"
                style={{ mixBlendMode: 'multiply' }}
              />
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-kin-border/40 transition-colors"
              >
                <X size={18} className="text-kin-muted" />
              </button>
            </div>

            <nav className="flex flex-col px-6 py-8 gap-1 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`py-4 px-3 text-base font-medium rounded-2xl transition-colors duration-150 ${
                    location.pathname === link.href
                      ? 'text-kin-steel bg-kin-steel/8'
                      : 'text-kin-navy hover:bg-kin-border/40'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="px-6 pb-10">
              <Link
                to="/solicita-inmueble"
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-kin-navy text-white font-medium rounded-full text-sm"
              >
                <Search size={14} />
                Búsqueda Inteligente
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
