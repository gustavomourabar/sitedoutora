
import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>Psicologia & Bem-Estar | Transforme Sua Vida</title>
        <meta name="description" content="Descubra o caminho para o equilíbrio emocional e mental. Atendimento psicológico personalizado com profissionais experientes." />
      </Helmet>
      <div className="min-h-screen">
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Testimonials />
        <CTA />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;
