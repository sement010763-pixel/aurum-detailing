import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Calculator from '@/components/Calculator';
import Comparison from '@/components/Comparison';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Faq from '@/components/Faq';
import Reviews from '@/components/Reviews';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';
import { useReveal } from '@/lib/utils';

function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-carbon">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Calculator />
        <Comparison />
        <Portfolio />
        <Process />
        <Faq />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
