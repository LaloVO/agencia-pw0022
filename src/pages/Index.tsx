import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AgentHeroSection from '@/components/home/AgentHeroSection';
import AgentIdentitySection from '@/components/home/AgentIdentitySection';
import AgentServicesSection from '@/components/home/AgentServicesSection';
import AgentPropertiesSection from '@/components/home/AgentPropertiesSection';
import AgentContactSection from '@/components/home/AgentContactSection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Agencia — Propiedades de Lujo en Tijuana</title>
        <meta
          name="description"
          content="El lujo trasciende lo material y se convierte en una experiencia de vida. Propiedades exclusivas en Zona Río, Playas, Toreo y más — Tijuana, México."
        />
      </Helmet>

      <Navbar />

      <main>
        <AgentHeroSection />
        <AgentIdentitySection />
        <AgentServicesSection />
        <AgentPropertiesSection />
        <AgentContactSection />
      </main>

      <Footer />
    </>
  );
};

export default Index;
