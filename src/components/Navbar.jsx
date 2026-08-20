import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Packages", path: "/packages" },
  { name: "Schools", path: "/schools" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`
          fixed inset-x-0 top-0 z-50
          transition-all duration-500
          ${
            scrolled
              ? "bg-[#071A35]/95 backdrop-blur-md"
              : "bg-transparent"
          }
        `}
      >
        <div className="relative mx-auto flex h-20 max-w-[1500px] items-center px-6 md:px-10 lg:px-14">

          {/* Logo */}
          <NavLink
            to="/"
            onClick={closeMenu}
            className="absolute left-6 z-10 md:left-10 lg:left-14"
            aria-label="RihlaTech Company home"
          >
            <span className="text-2xl font-semibold tracking-[0.18em] text-[#F2F4F7] md:text-3xl">
              RT<span className="text-[#C9A758]">C</span>
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `
                    relative py-2
                    text-[11px]
                    font-light
                    uppercase
                    tracking-[0.18em]
                    transition-colors duration-300
                    ${
                      isActive
                        ? "text-[#F2F4F7]"
                        : "text-[#C4CDDA] hover:text-[#F2F4F7]"
                    }
                  `
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    <span
                      className={`
                        absolute -bottom-1 left-1/2 h-px
                        -translate-x-1/2
                        bg-[#C9A758]
                        transition-all duration-300
                        ${isActive ? "w-full" : "w-0"}
                      `}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="
              absolute right-6 z-10
              flex h-10 w-10
              items-center justify-center
              text-[#F2F4F7]
              transition-colors duration-300
              hover:text-[#C9A758]
              lg:hidden
            "
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <FiX size={23} strokeWidth={1.3} />
            ) : (
              <FiMenu size={23} strokeWidth={1.3} />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="
              fixed inset-0 z-40
              flex items-center justify-center
              bg-[#071A35]
              lg:hidden
            "
          >
            <motion.nav
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{
                duration: 0.45,
                ease: "easeOut",
              }}
              className="flex flex-col items-center gap-7"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                  }}
                >
                  <NavLink
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `
                        text-sm
                        font-light
                        uppercase
                        tracking-[0.25em]
                        transition-colors duration-300
                        ${
                          isActive
                            ? "text-[#C9A758]"
                            : "text-[#F2F4F7] hover:text-[#C9A758]"
                        }
                      `
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;