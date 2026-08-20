import { Outlet } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#071A35] text-[#F2F4F7]">
        <ScrollToTop/>
      <Navbar />

      <main>
        <Outlet />
      </main>

      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/254119514015"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with RihlaTech on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.5,
          delay: 1,
          ease: "easeOut",
        }}
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="
          fixed
          bottom-6
          right-6
          z-40

          flex
          h-12
          w-12
          items-center
          justify-center

          border
          border-[#C9A758]/60

          bg-[#071A35]/90
          backdrop-blur-md

          text-[#C9A758]

          transition-colors
          duration-300

          hover:border-[#C9A758]
          hover:bg-[#C9A758]
          hover:text-[#071A35]

          md:bottom-8
          md:right-8
        "
      >
        <FaWhatsapp size={21} />
      </motion.a>

      <Footer />
    </div>
  );
};

export default Layout;