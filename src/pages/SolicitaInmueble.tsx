import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function SolicitaInmueble() {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>Búsqueda Inteligente — Agencia</title>
        <meta
          name="description"
          content="Define tu perfil, presupuesto y estilo de vida. Encontramos la propiedad exacta que buscas en Tijuana."
        />
      </Helmet>

      <Navbar />

      <main className="min-h-screen pt-28 pb-24">
        <div className="kin-container max-w-5xl">
          {/* Editorial header */}
          <div className="mb-12 text-center relative">
            {/* Ghost K */}
            <span
              className="absolute select-none pointer-events-none font-bold text-kin-navy leading-none left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
              style={{ fontSize: 'clamp(8rem, 20vw, 20rem)', opacity: 0.03 }}
              aria-hidden="true"
            >
              K
            </span>
            <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-kin-steel mb-4">
              Búsqueda Inteligente
            </p>
            <h1
              className="relative font-light text-kin-navy leading-tight mb-4"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)' }}
            >
              Cuéntenos qué <span className="font-semibold">propiedad busca</span>
            </h1>
            <p className="relative text-sm text-kin-muted max-w-lg mx-auto leading-relaxed">
              Seis pasos. Información precisa. Una recomendación hecha para su perfil
              y su estilo de vida en Tijuana.
            </p>
          </div>

          {/* Glass container for form */}
          <div className="kin-glass rounded-3xl p-6 md:p-10">
            <FormularioMultiStep />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
