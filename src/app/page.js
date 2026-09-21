import Preloader from '@/components/Preloader/Preloader';
import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Process from '@/components/Process/Process';
import Capabilities from '@/components/Capabilities/Capabilities';
import Products from '@/components/Products/Products';
import About from '@/components/About/About';
import CTA from '@/components/CTA/CTA';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main id="main-content">
        <Hero />
        <Process />
        <Capabilities />
        <Products />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
