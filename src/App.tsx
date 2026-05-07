import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Nav } from './components/Nav';
import { BootLoader } from './components/BootLoader';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { TrustBar } from './components/TrustBar';
import { ProductGrid } from './components/ProductGrid';
import { Lookbook } from './components/Lookbook';
import { Materials } from './components/Materials';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { useLenis } from './hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLenis();
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handleRouteChange = () => {
      setPathname(window.location.pathname);
      if (window.location.hash) {
        window.setTimeout(() => {
          document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  useEffect(() => {
    const contexts = gsap.context(() => {
      gsap.to('.parallax-slow', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => contexts.revert();
  }, [pathname]);

  const isCheckout = pathname === '/checkout';
  const isContact = pathname === '/contact';

  return (
    <>
      <BootLoader enabled={!isCheckout && !isContact} />
      <Nav />
      {isCheckout ? (
        <CheckoutPage />
      ) : isContact ? (
        <ContactPage />
      ) : (
        <>
          <main>
            <div className="parallax-slow">
              <Hero />
            </div>
            <TrustBar />
            <Countdown />
            <ProductGrid />
            <Lookbook />
            <Materials />
          </main>
          <Footer />
        </>
      )}
      <CartDrawer />
    </>
  );
}

export default App;
