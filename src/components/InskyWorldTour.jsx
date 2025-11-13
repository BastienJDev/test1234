
import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "./ui/Button";
import { Card, CardContent } from "./ui/Card";

export default function InskyWorldTour() {
  const [page, setPage] = useState("home");
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, -100]);

  const Header = () => (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-6 bg-[#030B1A]/90 backdrop-blur-md text-white shadow-md transition-all">
      <div onClick={() => setPage('home')} className="cursor-pointer text-2xl font-serif tracking-widest text-yellow-500">INSKY WORLD TOUR LUXURY</div>
      <nav className="space-x-6 text-sm">
        {['Accueil', 'Destinations', 'Lifestyle', 'Tour', 'Insky', 'Contact'].map((item) => (
          <button key={item} onClick={() => setPage(item.toLowerCase())} className="hover:text-yellow-400 transition">{item}</button>
        ))}
      </nav>
      <Button className="bg-yellow-500 text-black font-semibold hover:bg-yellow-400">Créer un compte</Button>
    </header>
  );

  const Hero = () => (
    <section className="relative h-[100vh] overflow-hidden">
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1533055640609-24b498dfdbe4?auto=format&fit=crop&w=1600&q=80)' }}></motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80 flex flex-col justify-center items-center text-center text-white px-4">
        <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 1 }} className="text-4xl md:text-6xl font-serif mb-4">
          Découvrez le monde du luxe à portée de main.
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }} className="max-w-2xl text-lg md:text-xl mb-6">
          Vivez une expérience unique à travers nos destinations d’exception, entre élégance, confort et exclusivité.
        </motion.p>
        <motion.div whileHover={{ scale: 1.05 }}>
          <Button onClick={() => setPage('tour')} className="bg-yellow-500 text-black font-semibold text-lg hover:bg-yellow-400">Explorer le Tour →</Button>
        </motion.div>
      </div>
    </section>
  );

  const SectionTitle = ({ title, subtitle }) => (
    <div className="text-center mb-12">
      <h2 className="text-3xl font-serif mb-4 text-gray-900">{title}</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );

  const ParallaxSection = ({ image, children }) => {
    const { scrollY } = useScroll();
    const offsetY = useTransform(scrollY, [0, 500], [0, -150]);
    return (
      <section className="relative h-[70vh] overflow-hidden flex items-center justify-center">
        <motion.img src={image} alt="background" style={{ y: offsetY }} className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-center">
          {children}
        </div>
      </section>
    );
  };

  const Properties = () => (
    <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="py-20 bg-white text-center">
      <SectionTitle title="Nos propriétés d’exception à travers le monde" subtitle="Découvrez une sélection exclusive de villas, appartements et résidences disponibles à la location ou à l’acquisition." />
      <div className="grid md:grid-cols-3 gap-6 px-8">
        {['Dubaï', 'Marbella', 'Côte d’Azur'].map((loc, i) => (
          <motion.div key={i} whileHover={{ scale: 1.03 }} className="shadow-xl rounded-2xl overflow-hidden">
            <img src={`https://source.unsplash.com/random/800x600?${loc}`} alt={loc} className="h-56 w-full object-cover" />
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{loc}</h3>
              <p className="text-gray-500 text-sm">Propriétés exclusives et expériences sur mesure.</p>
            </CardContent>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );

  const Destinations = () => (
    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="py-20 bg-[#F8F8F8] text-center">
      <SectionTitle title="Nos destinations de prestige" subtitle="Chaque destination incarne une vision unique du luxe. Explorez des lieux d’exception pensés pour une clientèle d’élite." />
      <div className="grid md:grid-cols-4 gap-6 px-8">
        {['Dubaï', 'RAS Al Khaimah', 'Côte d’Azur', 'Île Maurice', 'Paris', 'Marrakech', 'Suisse', 'Marbella'].map((loc, i) => (
          <motion.div key={i} whileHover={{ scale: 1.05 }} className="relative cursor-pointer overflow-hidden rounded-2xl shadow-lg" onClick={() => setPage('tour')}>
            <img src={`https://source.unsplash.com/random/800x600?${loc}`} alt={loc} className="h-56 w-full object-cover" />
            <motion.div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-semibold text-xl">{loc}</motion.div>
          </motion.div>
        ))}
      </div>
      <Button className="mt-12 bg-yellow-500 text-black hover:bg-yellow-400">Découvrir toutes les destinations →</Button>
    </motion.section>
  );

  const Lifestyle = () => (
    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="py-20 bg-white text-center">
      <SectionTitle title="Vivez le luxe au-delà du séjour" subtitle="Plongez dans le lifestyle unique de chaque destination : gastronomie, art, détente et moments exclusifs." />
      <div className="grid md:grid-cols-3 gap-6 px-8">
        {['gastronomy', 'yacht', 'spa'].map((theme, i) => (
          <motion.div key={i} whileHover={{ scale: 1.05 }} className="relative rounded-2xl overflow-hidden shadow-lg">
            <img src={`https://source.unsplash.com/random/800x600?${theme}`} alt={theme} className="h-56 w-full object-cover" />
          </motion.div>
        ))}
      </div>
      <Button className="mt-12 bg-yellow-500 text-black hover:bg-yellow-400">Découvrez le lifestyle →</Button>
    </motion.section>
  );

  const Insky = () => (
    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="py-20 bg-[#F8F8F8] text-center">
      <SectionTitle title="Insky World Tour – L’exclusivité sans frontières" subtitle="Née de la passion du voyage et de l’excellence, Insky World Tour incarne un nouveau concept du luxe : celui d’un monde connecté où chaque expérience est sur mesure." />
      <div className="grid md:grid-cols-2 gap-8 px-8 items-center">
        <motion.img src="https://images.unsplash.com/photo-1556742400-b5b7c5121f3a?auto=format&fit=crop&w=1600&q=80" className="rounded-2xl shadow-lg" alt="team" />
        <div className="text-left space-y-4">
          <p className="text-gray-700">Créée par des experts du voyage de prestige et de l’immobilier international, Insky redéfinit la manière de découvrir le monde : élégance, discrétion et services d’exception.</p>
          <p className="text-gray-700">Chaque séjour devient une histoire à vivre.</p>
        </div>
      </div>
    </motion.section>
  );

  const Contact = () => (
    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="py-20 bg-white text-center">
      <SectionTitle title="Contactez-nous" subtitle="Notre conciergerie digitale vous répond 24h/24 pour toute demande personnalisée." />
      <form className="max-w-2xl mx-auto grid grid-cols-1 gap-4 text-left">
        <input placeholder="Nom complet" className="border p-3 rounded-md" />
        <input placeholder="Email" className="border p-3 rounded-md" />
        <input placeholder="Téléphone" className="border p-3 rounded-md" />
        <input placeholder="Destination souhaitée" className="border p-3 rounded-md" />
        <textarea placeholder="Message" rows="4" className="border p-3 rounded-md"></textarea>
        <Button className="bg-yellow-500 text-black hover:bg-yellow-400">Envoyer ma demande</Button>
      </form>
    </motion.section>
  );

  const Footer = () => (
    <footer className="bg-[#030B1A] text-white py-12 text-center space-y-4">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="flex justify-center space-x-6 text-sm">
        {['À propos', 'Destinations', 'Lifestyle', 'Contact', 'Mentions légales', 'CGV', 'Confidentialité'].map((item, i) => (
          <a key={i} href="#" className="hover:text-yellow-400">{item}</a>
        ))}
      </motion.div>
      <p className="text-gray-400 text-sm">© 2025 Insky World Tour Luxury | contact@inskyworldtour.com | +41 22 700 30 08</p>
    </footer>
  );

  return (
    <div className="font-sans bg-white overflow-x-hidden">
      <Header />
      <div className="pt-24">
        {page === 'home' && (<>
          <Hero />
          <ParallaxSection image="https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1600&q=80">
            <h2 className="text-4xl font-serif">Luxe et Horizon</h2>
          </ParallaxSection>
          <Properties />
          <Destinations />
          <Lifestyle />
          <ParallaxSection image="https://images.unsplash.com/photo-1519821172141-b5d8a4d6c22f?auto=format&fit=crop&w=1600&q=80">
            <h2 className="text-4xl font-serif">Voyagez autrement</h2>
          </ParallaxSection>
          <Insky />
          <Contact />
        </>)}
        {page === 'destinations' && <Destinations />}
        {page === 'lifestyle' && <Lifestyle />}
        {page === 'insky' && <Insky />}
        {page === 'contact' && <Contact />}
        {page === 'tour' && (
          <section className="relative h-[100vh] flex flex-col justify-center items-center bg-black text-white text-center overflow-hidden">
            <video autoPlay loop muted className="absolute w-full h-full object-cover opacity-60" src="https://videos.pexels.com/video-files/856415/856415-hd_1920_1080_30fps.mp4"></video>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="text-5xl font-serif z-10">Bienvenue à Dubaï — là où le rêve devient réalité.</motion.h1>
            <motion.div whileHover={{ scale: 1.05 }} className="z-10 mt-8">
              <Button onClick={() => setPage('home')} className="bg-yellow-500 text-black font-semibold hover:bg-yellow-400">Retour à l’accueil</Button>
            </motion.div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  );
}
