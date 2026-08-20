import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  const navigation = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Packages", path: "/packages" },
    { name: "Schools", path: "/schools" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const serviceLinks = [
    "Web Development",
    "Mobile Development",
    "Management Systems",
    "Cloud Infrastructure",
    "AI Solutions",
    "Digital Growth",
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      url: "#",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "#",
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      url: "#",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      url: "#",
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      url: "#",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      url: "#",
    },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#041226]">
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-24 lg:px-14">

        {/* TOP */}
        <div className="grid gap-16 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">

          {/* BRAND */}
          <div className="max-w-md">
            <Link
              to="/"
              className="inline-block text-2xl font-semibold tracking-[0.18em] text-[#F2F4F7] transition-colors duration-300"
            >
              RT<span className="text-[#C9A758]">C</span>
            </Link>

            <p className="mt-7 max-w-sm text-sm font-light leading-8 tracking-wide text-[#8FA2BD]">
              Technology and digital solutions built around your
              organisation.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href="tel:0119514015"
                className="block w-fit text-sm font-light tracking-wide text-[#C4CDDA] transition-colors duration-300 hover:text-[#C9A758]"
              >
                0119514015
              </a>

              <a
                href="mailto:rihlatechcompany@gmail.com"
                className="block w-fit text-sm font-light tracking-wide text-[#C4CDDA] transition-colors duration-300 hover:text-[#C9A758]"
              >
                rihlatechcompany@gmail.com
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2F4F7]">
              Navigation
            </h3>

            <nav className="mt-7 flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="w-fit text-sm font-light tracking-wide text-[#8FA2BD] transition-colors duration-300 hover:text-[#C9A758]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2F4F7]">
              Services
            </h3>

            <nav className="mt-7 flex flex-col gap-4">
              {serviceLinks.map((service) => (
                <Link
                  key={service}
                  to="/services"
                  className="w-fit text-sm font-light tracking-wide text-[#8FA2BD] transition-colors duration-300 hover:text-[#C9A758]"
                >
                  {service}
                </Link>
              ))}
            </nav>
          </div>

          {/* CONNECT */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2F4F7]">
              Connect
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-fit items-center gap-3 text-sm font-light tracking-wide text-[#8FA2BD] transition-colors duration-300 hover:text-[#C9A758]"
                  >
                    <Icon
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5"
                    />

                    <span>{social.name}</span>

                    <FiArrowUpRight
                      size={12}
                      className="ml-1 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="mt-20 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <p className="text-xs font-light tracking-wide text-[#8FA2BD]">
              © {new Date().getFullYear()} RihlaTech Company. All rights reserved.
            </p>

            <div className="flex items-center gap-7 text-xs font-light tracking-wide text-[#8FA2BD]">
              <Link
                to="/contact"
                className="transition-colors duration-300 hover:text-[#C9A758]"
              >
                Privacy
              </Link>

              <Link
                to="/contact"
                className="transition-colors duration-300 hover:text-[#C9A758]"
              >
                Terms
              </Link>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;