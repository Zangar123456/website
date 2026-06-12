import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { QuizSection } from './components/QuizSection';
import { Advantages } from './components/Advantages';
import { FAQ } from './components/FAQ';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-brand-blue selection:text-white">
      {/* Dynamic Header with logo and contact anchor */}
      <Header />

      {/* Hero presentation with key bullet triggers */}
      <Hero />

      {/* Main Peptides & Bioregulation Interactive Catalog */}
      <CatalogSection />

      {/* Step by Step Survey Questionnaire Wizard */}
      <QuizSection />

      {/* Bento Grid layout of high safety standards & cold-chains */}
      <Advantages />

      {/* Satisfied Clients feedback cards */}
      <Reviews />

      {/* FAQ Accordion system with fluid heights transitions */}
      <FAQ />

      {/* Standard legal disclosure cautions and copyright labels */}
      <Footer />

      {/* 24/7 Pulsing custom WhatsApp popup assistant widget */}
      <FloatingWhatsApp />
    </div>
  );
}
