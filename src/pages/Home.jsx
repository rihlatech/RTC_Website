import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaAws,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiPostgresql,
//   SiOpenai,
  SiFlutter,
} from "react-icons/si";

import heroTowers from "../assets/hero-towers.jpg";


/* =========================================================
   SERVICES
========================================================= */

const services = [
  {
    number: "01",
    title: "Software Solutions",
    description:
      "Websites, applications, management systems, and custom platforms built around your organisation.",
  },
  {
    number: "02",
    title: "Cloud & Infrastructure",
    description:
      "Cloud deployment, hosting, databases, security, backups, and infrastructure support.",
  },
  {
    number: "03",
    title: "Digital Growth",
    description:
      "Digital marketing, SEO, social media, content strategy, and advertising designed to grow your reach.",
  },
  {
    number: "04",
    title: "AI Solutions",
    description:
      "AI assistants, automation, intelligent systems, and AI integrations for modern organisations.",
  },
  {
    number: "05",
    title: "Mobile Development",
    description:
      "Modern Android, iOS, and cross-platform applications designed around your users and operations.",
  },
  {
    number: "06",
    title: "Business Systems",
    description:
      "CRM, inventory, POS, school, hospital, and custom management systems that simplify operations.",
  },
];


/* =========================================================
   TECHNOLOGIES
========================================================= */

const technologies = [
  {
    name: "React",
    icon: FaReact,
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
  },
  {
    name: "Python",
    icon: FaPython,
  },
  {
    name: "Flutter",
    icon: SiFlutter,
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
  },
  {
    name: "AWS",
    icon: FaAws,
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
  },
];


/* =========================================================
   WHY RTC
========================================================= */

const reasons = [
  {
    number: "01",
    title: "Built Around You",
    text:
      "We understand your requirements first, then build technology around the way your organisation works.",
  },
  {
    number: "02",
    title: "Technology That Works",
    text:
      "Our focus is practical technology that improves how organisations operate, communicate, and grow.",
  },
  {
    number: "03",
    title: "One Digital Partner",
    text:
      "From your first website to advanced systems, cloud infrastructure, AI, and digital growth, RTC can grow with you.",
  },
];


/* =========================================================
   SELECTED WORK
========================================================= */

const projects = [
  {
    category: "REAL ESTATE",
    title: "Dynasty Spaces",
    description:
      "A premium digital platform designed to showcase developments and connect property buyers with opportunities.",
  },
  {
    category: "DIGITAL MARKETING",
    title: "Sensation Marketing Agency",
    description:
      "A digital presence designed around marketing, creative production, real estate marketing, and business growth.",
  },
  {
    category: "CUSTOM TECHNOLOGY",
    title: "Business Platforms",
    description:
      "Custom digital platforms designed to simplify operations and create better experiences for organisations.",
  },
];


/* =========================================================
   HOME
========================================================= */

const Home = () => {
  return (
    <main>
{/* =========================================================
    HERO
========================================================= */}

<section className="relative min-h-screen overflow-hidden">

  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src={heroTowers}
      alt=""
      className="h-full w-full object-cover object-center"
    />
  </div>

  {/* Royal Blue Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-[#071A35]/10 via-[#071A35]/45 to-[#071A35]" />

  {/* Side Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/35 via-transparent to-[#071A35]/25" />

  {/* Hero Content */}
  <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center"
    >

     <div className="w-[clamp(14rem,38vw,30rem)]">

  {/* RTC */}
  <motion.h1
    initial={{
      opacity: 0,
      letterSpacing: "0.4em",
    }}
    animate={{
      opacity: 1,
      letterSpacing: "0.2em",
    }}
    transition={{
      duration: 1.2,
      ease: "easeOut",
    }}
    className="
      w-full
      pl-[0.2em]
      text-center
      text-[clamp(4.5rem,12vw,9rem)]
      font-semibold
      leading-none
      text-[#F2F4F7]
    "
  >
    RT<span className="text-[#C9A758]">C</span>
  </motion.h1>


  {/* Company Name */}
  <motion.p
    initial={{
      opacity: 0,
      y: 15,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      duration: 0.8,
      delay: 0.45,
    }}
    className="
      mt-5
      w-full
      text-center
      text-[clamp(1rem,2.8vw,1.7rem)]
      font-light
    
      tracking-[0.08em]
      leading-none
      whitespace-nowrap
      text-[#C4CDDA]
    "
  >
    RihlaTech Company
  </motion.p>

</div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.7,
        }}
        className="mt-10 flex flex-col gap-3 sm:flex-row"
      >

        <Link
          to="/services"
          className="
            min-w-[170px]
            border
            border-[#C9A758]
            bg-[#C9A758]
            px-7
            py-3.5
            text-[10px]
            font-medium
            uppercase
            tracking-[0.2em]
            text-[#071A35]
            transition-all
            duration-300
            hover:bg-transparent
            hover:text-[#C9A758]
          "
        >
          Our Services
        </Link>

        <Link
          to="/contact"
          className="
            min-w-[170px]
            border
            border-[#C4CDDA]/50
            bg-transparent
            px-7
            py-3.5
            text-[10px]
            font-medium
            uppercase
            tracking-[0.2em]
            text-[#F2F4F7]
            transition-all
            duration-300
            hover:border-[#C9A758]
            hover:text-[#C9A758]
          "
        >
          Inquire
        </Link>

      </motion.div>

    </motion.div>
  </div>

  {/* Bottom Fade */}
  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#071A35] to-transparent" />

</section>

{/* =========================================================
    WHO WE ARE
========================================================= */}

<section className="bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-5xl text-center">

    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
    >

      {/* Label */}
      <p className="mb-7 text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
        Who We Are
      </p>

      {/* Heading */}
      <h2 className="text-3xl font-medium leading-tight tracking-tight text-[#F2F4F7] sm:text-4xl md:text-5xl">
        Technology built around your organisation.
      </h2>

      {/* Description */}
      <p className="mx-auto mt-10 max-w-4xl text-base font-light leading-9 tracking-wide text-[#C4CDDA] sm:text-lg">
        RihlaTech Company builds technology and digital solutions that help
        organisations establish their digital presence, simplify operations,
        connect with their audiences, and grow. From websites and applications
        to management systems, cloud infrastructure, artificial intelligence,
        and digital growth, we build solutions around the way your organisation
        works.
      </p>

      {/* Accent Line */}
      <div className="mx-auto mt-10 h-px w-12 bg-[#C9A758]" />

      {/* Keywords */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-light uppercase tracking-[0.25em] text-[#8FA2BD]">
        <span>Technology</span>
        <span className="text-[#C9A758]">·</span>
        <span>Digital</span>
        <span className="text-[#C9A758]">·</span>
        <span>Growth</span>
      </div>

    </motion.div>

  </div>

</section>

{/* =========================================================
    SERVICES
========================================================= */}

<section className="bg-[#0B2A52] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    {/* Section Introduction */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-16 max-w-2xl"
    >

      <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
        What We Do
      </p>

      <h2 className="text-3xl font-medium leading-tight text-[#F2F4F7] sm:text-4xl md:text-5xl">
        Technology and digital services built around your organisation.
      </h2>

      <p className="mt-6 text-sm font-light leading-8 tracking-wide text-[#C4CDDA]">
        From digital presence to advanced technology, we provide solutions
        designed around the way your organisation works.
      </p>

    </motion.div>


    {/* Services Grid */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {services.map((service, index) => (

        <motion.div
          key={service.number}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -5 }}
          className="
            group
            border
            border-[#8FA2BD]/20
            bg-[#0B2A52]
            p-8
            transition-all
            duration-500
            hover:border-[#C9A758]/60
            md:p-10
          "
        >

          {/* Number */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#C9A758]
          ">
            {service.number}
          </span>


          {/* Title */}
          <h3 className="
            mt-8
            text-xl
            font-medium
            tracking-tight
            text-[#F2F4F7]
          ">
            {service.title}
          </h3>


          {/* Description */}
          <p className="
            mt-5
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {service.description}
          </p>


          {/* Hover Accent */}
          <div className="
            mt-8
            h-px
            w-8
            bg-[#C9A758]
            transition-all
            duration-500
            group-hover:w-14
          " />

        </motion.div>

      ))}

    </div>


    {/* View More */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-12"
    >

      <Link
        to="/services"
        className="
          inline-flex
          border
          border-[#8FA2BD]/30
          px-7
          py-3.5
          text-[10px]
          font-medium
          uppercase
          tracking-[0.25em]
          text-[#F2F4F7]
          transition-all
          duration-300
          hover:border-[#C9A758]
          hover:text-[#C9A758]
        "
      >
        View All Services
      </Link>

    </motion.div>

  </div>

</section>

{/* =========================================================
    TECHNOLOGIES
========================================================= */}

<section className="bg-[#071A35] py-32 md:py-40">

 {/* Section Heading */}
<div className="mx-auto max-w-4xl px-6 text-center md:px-10">

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="flex flex-col items-center"
  >

    <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
      Technologies
    </p>

    <h2 className="text-center text-3xl font-medium text-[#F2F4F7] sm:text-4xl md:text-5xl">
      Built with modern technology.
    </h2>

    <p className="
      mx-auto
      mt-6
      max-w-xl
      text-center
      text-sm
      font-light
      leading-8
      tracking-wide
      text-[#8FA2BD]
    ">
      We use modern tools and technologies to build reliable,
      scalable digital solutions.
    </p>

  </motion.div>

</div>


  {/* Scrolling Technologies */}
  <div className="relative mt-16 overflow-hidden border-y border-[#8FA2BD]/10 py-8">

    <motion.div
      animate={{ x: ["0%", "-50%"] }}
      transition={{
        duration: 30,
        repeat: Infinity,
        ease: "linear",
      }}
      className="flex w-max items-center gap-14 px-8"
    >

      {[...technologies, ...technologies].map((technology, index) => {

        const Icon = technology.icon;

        return (
          <div
            key={`${technology.name}-${index}`}
            className="
              flex
              min-w-[120px]
              items-center
              justify-center
              gap-3
              text-[#8FA2BD]
              transition-colors
              duration-300
              hover:text-[#C9A758]
            "
          >

            <Icon size={20} />

            <span className="
              whitespace-nowrap
              text-xs
              font-light
              tracking-wide
            ">
              {technology.name}
            </span>

          </div>
        );

      })}

    </motion.div>

  </div>

</section>

{/* =========================================================
    WHY RTC
========================================================= */}

<section className="bg-[#123D70] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.7fr]">

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
          Why RTC
        </p>

        <h2 className="mt-6 text-3xl font-medium leading-tight text-[#F2F4F7] sm:text-4xl md:text-5xl">
          Technology with purpose.
        </h2>

      </motion.div>


      {/* Reasons */}
      <div className="divide-y divide-[#8FA2BD]/15 border-y border-[#8FA2BD]/15">

        {reasons.map((reason, index) => (

          <motion.div
            key={reason.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              grid
              gap-6
              py-9
              md:grid-cols-[70px_200px_1fr]
              md:items-start
            "
          >

            {/* Number */}
            <span className="
              text-[10px]
              font-light
              tracking-[0.25em]
              text-[#C9A758]
            ">
              {reason.number}
            </span>


            {/* Title */}
            <h3 className="
              text-lg
              font-medium
              text-[#F2F4F7]
            ">
              {reason.title}
            </h3>


            {/* Description */}
            <p className="
              max-w-xl
              text-sm
              font-light
              leading-7
              text-[#C4CDDA]
            ">
              {reason.text}
            </p>

          </motion.div>

        ))}

      </div>

    </div>

  </div>

</section>

{/* =========================================================
    OUR WORK
========================================================= */}

<section className="bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-16 max-w-2xl"
    >

      <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
        Selected Work
      </p>

      <h2 className="text-3xl font-medium text-[#F2F4F7] sm:text-4xl md:text-5xl">
        Built for real organisations.
      </h2>

      <p className="mt-6 text-sm font-light leading-8 tracking-wide text-[#8FA2BD]">
        A selection of digital experiences and technology solutions we've
        built for organisations and businesses.
      </p>

    </motion.div>


    {/* Projects */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {projects.map((project, index) => (

        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -5 }}
          className="
            group
            border
            border-[#8FA2BD]/20
            p-8
            transition-all
            duration-500
            hover:border-[#C9A758]/60
            md:p-10
          "
        >

          {/* Category */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#C9A758]
          ">
            {project.category}
          </span>


          {/* Project Name */}
          <h3 className="
            mt-8
            text-2xl
            font-medium
            tracking-tight
            text-[#F2F4F7]
          ">
            {project.title}
          </h3>


          {/* Description */}
          <p className="
            mt-5
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {project.description}
          </p>


          {/* Accent */}
          <div className="
            mt-10
            h-px
            w-8
            bg-[#C9A758]
            transition-all
            duration-500
            group-hover:w-14
          " />

        </motion.article>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    FINAL CTA
========================================================= */}

<section className="bg-[#0B2A52] px-6 py-36 text-center md:px-10 md:py-48">

  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="mx-auto flex max-w-3xl flex-col items-center"
  >

    {/* Label */}
    <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
      Start With RTC
    </p>

    {/* Heading */}
    <h2 className="mt-6 text-center text-4xl font-medium leading-tight text-[#F2F4F7] sm:text-5xl md:text-6xl">
      Let's build something that works.
    </h2>

    {/* Description */}
    <p className="
      mx-auto
      mt-7
      max-w-xl
      text-center
      text-sm
      font-light
      leading-8
      tracking-wide
      text-[#C4CDDA]
    ">
      Tell us what you're building, what you're trying to improve, or where
      you want to go next.
    </p>

    {/* CTA */}
    <Link
      to="/contact"
      className="
        mt-10
        inline-flex
        border
        border-[#C9A758]
        bg-[#C9A758]
        px-9
        py-4
        text-[10px]
        font-medium
        uppercase
        tracking-[0.22em]
        text-[#071A35]
        transition-all
        duration-300
        hover:bg-transparent
        hover:text-[#C9A758]
      "
    >
      Talk To RTC
    </Link>

  </motion.div>

</section>





     

    </main>
  );
};

export default Home;