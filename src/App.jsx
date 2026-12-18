import { MotionConfig } from "motion/react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Capabilities from "./components/Capabilities.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Fabrication from "./components/Fabrication.jsx";
import Process from "./components/Process.jsx";
import Work from "./components/Work.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <About />
        <Services />
        <Fabrication />
        <Process />
        <Work />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </MotionConfig>
  );
}
