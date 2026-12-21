import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { waLink } from "../data/site.js";

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 block size-14 sm:bottom-6 sm:right-6 2xl:size-16 rounded-full shadow-lg shadow-black/20 transition-transform hover:scale-105"
        >
          <img src="images/whatsapp_logo.webp" alt="" className="size-full" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
