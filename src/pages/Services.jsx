import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import servicesTower from "../assets/services-tower.jpg";


/* =========================================================
   SERVICE CATEGORIES
========================================================= */

const serviceCategories = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Professional websites, web applications, portals, and digital platforms built around your organisation.",
  },
  {
    number: "02",
    title: "Mobile Development",
    description:
      "Modern Android, iOS, and cross-platform applications designed around your users and operations.",
  },
  {
    number: "03",
    title: "Management Systems",
    description:
      "Custom systems that help organisations manage operations, information, customers, staff, and resources.",
  },
  {
    number: "04",
    title: "Cloud & Infrastructure",
    description:
      "Hosting, cloud deployment, databases, security, backups, and infrastructure management.",
  },
  {
    number: "05",
    title: "AI Solutions",
    description:
      "AI assistants, automation, intelligent knowledge systems, and custom AI integrations.",
  },
  {
    number: "06",
    title: "Digital Growth",
    description:
      "Digital marketing, SEO, social media management, content strategy, and paid advertising.",
  },
];


/* =========================================================
   AUDIENCE SOLUTIONS
========================================================= */

const audienceSolutions = [
  {
    title: "Private Schools",
    description:
      "Digital solutions designed to strengthen your school's presence, communication, operations, and growth.",
    link: "/schools",
  },
  {
    title: "Businesses",
    description:
      "Technology and digital growth solutions designed around your business and its objectives.",
    link: "/packages",
  },
  {
    title: "Healthcare",
    description:
      "Digital solutions that help healthcare organisations improve operations, communication, and service delivery.",
    link: "/contact",
  },
  {
    title: "Custom Solutions",
    description:
      "Technology designed around specific organisational requirements, workflows, and challenges.",
    link: "/contact",
  },
];


/* =========================================================
   WEB DEVELOPMENT
========================================================= */

const webServices = [
  {
    title: "Business Websites",
    description:
      "Professional websites designed to establish your business online and convert visitors into customers.",
  },
  {
    title: "School Websites",
    description:
      "Modern websites designed to help schools communicate with parents and attract new families.",
  },
  {
    title: "Custom Websites",
    description:
      "Purpose-built websites designed around your organisation, brand, workflow, and specific goals.",
  },
];


const mobileServices = [
  {
    title: "Android Applications",
    description:
      "Custom Android applications designed around your organisation, users, and operational requirements.",
  },
  {
    title: "iOS Applications",
    description:
      "Modern mobile applications designed for Apple's ecosystem and its users.",
  },
  {
    title: "Custom Mobile Solutions",
    description:
      "Mobile applications built around unique requirements, workflows, and business objectives.",
  },
];

const managementServices = [
  {
    title: "School Management Systems",
    description:
      "Digital platforms for managing students, teachers, parents, fees, attendance, examinations, and school operations.",
  },
  {
    title: "Hospital Management Systems",
    description:
      "Technology solutions for managing patients, appointments, billing, records, pharmacy, laboratory operations, and more.",
  },
  {
    title: "Custom ERP Solutions",
    description:
      "Integrated systems designed around your organisation's workflows and specific operational requirements.",
  },
];

const cloudServices = [
  {
    title: "Domain & Hosting",
    description:
      "Domain registration, hosting, DNS, SSL, website configuration, and ongoing technical support.",
  },
  {
    title: "Cloud Deployment",
    description:
      "Deploy and manage websites, applications, databases, and digital platforms on modern cloud infrastructure.",
  },
  {
    title: "Custom Infrastructure",
    description:
      "Cloud and infrastructure solutions designed around your organisation's technical requirements.",
  },
];

const aiServices = [
  {
    title: "AI Customer Service",
    description:
      "AI-powered assistants that help businesses respond to customer questions, enquiries, and support requests around the clock.",
  },
  {
    title: "AI Business Automation",
    description:
      "Intelligent automation that helps organisations reduce repetitive work, streamline processes, and improve operational efficiency.",
  },
  {
    title: "Custom AI Integrations",
    description:
      "AI solutions designed and integrated around your organisation's specific requirements, workflows, systems, and objectives.",
  },
];

const growthServices = [
  {
    title: "Digital Marketing",
    description:
      "Strategic digital marketing designed to increase your organisation's visibility, engagement, and customer acquisition.",
  },
  {
    title: "Search Engine Optimisation",
    description:
      "Improve your website's visibility across search engines and help the right customers discover your organisation.",
  },
  {
    title: "Social Media & Content",
    description:
      "Content planning, social media management, creative direction, and campaigns designed around your audience and objectives.",
  },
];


/* =========================================================
   SERVICES PAGE
========================================================= */

const Services = () => {
    const [selectedService, setSelectedService] = useState(null);
  return (
    <main>

     {/* =========================================================
    SERVICES HERO
========================================================= */}

<section className="relative overflow-hidden bg-[#071A35] px-6 py-36 md:px-10 md:py-48 lg:px-14">

  {/* Background Image */}
  <div className="absolute inset-0">

    <img
      src={servicesTower}
      alt=""
      className="h-full w-full object-cover object-center"
    />

  </div>


  {/* Dark Royal Blue Overlay */}
  <div className="
    absolute
    inset-0
    bg-[#071A35]/55
  " />


  {/* Vertical Fade */}
  <div className="
    absolute
    inset-0
    bg-gradient-to-b
    from-[#071A35]/20
    via-[#071A35]/55
    to-[#071A35]
  " />


  {/* Side Fade */}
  <div className="
    absolute
    inset-0
    bg-gradient-to-r
    from-[#071A35]/65
    via-[#071A35]/20
    to-[#071A35]/45
  " />


  {/* Content */}
  <div className="relative mx-auto max-w-7xl">

    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="max-w-4xl"
    >

      {/* Label */}
      <p className="
        text-[10px]
        font-medium
        uppercase
        tracking-[0.35em]
        text-[#C9A758]
      ">
        Our Services
      </p>


      {/* Heading */}
      <h1 className="
        mt-7
        text-4xl
        font-medium
        leading-tight
        tracking-tight
        text-[#F2F4F7]
        sm:text-5xl
        md:text-6xl
        lg:text-7xl
      ">
        Technology built around your organisation.
      </h1>


      {/* Description */}
      <p className="
        mt-8
        max-w-3xl
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#C4CDDA]
        sm:text-base
      ">
        RTC provides digital solutions that help organisations build, manage,
        and grow their digital operations — from websites and mobile
        applications to management systems, cloud infrastructure, AI
        solutions, and digital marketing.
      </p>


      {/* Accent */}
      <div className="mt-10 h-px w-16 bg-[#C9A758]" />

    </motion.div>

  </div>


  {/* Bottom Fade */}
  <div className="
    pointer-events-none
    absolute
    inset-x-0
    bottom-0
    h-48
    bg-gradient-to-t
    from-[#0B2A52]
    to-transparent
  " />

</section>

{/* =========================================================
    SERVICES INTRODUCTION
========================================================= */}

<section className="bg-[#0B2A52] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    {/* Introduction */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="max-w-3xl"
    >

      <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A758]">
        Solutions
      </p>

      <h2 className="mt-6 text-3xl font-medium leading-tight text-[#F2F4F7] sm:text-4xl md:text-5xl">
        Digital solutions designed around your needs.
      </h2>

      <p className="mt-7 text-sm font-light leading-8 tracking-wide text-[#C4CDDA] sm:text-base">
        Whether you're a private school looking to strengthen your digital
        presence, a business looking to grow online, or an organisation
        requiring a custom technology solution, explore the services designed
        around your needs.
      </p>

    </motion.div>


    {/* Explore */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        delay: 0.15,
      }}
      className="mt-20"
    >

      <div className="mb-8">

        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#8FA2BD]">
          Explore Our Solutions
        </p>

      </div>


      {/* Audience Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {audienceSolutions.map((solution, index) => (

          <motion.div
            key={solution.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: index * 0.08,
            }}
            whileHover={{ y: -4 }}
            className="
              group
              border
              border-[#8FA2BD]/20
              p-7
              transition-all
              duration-500
              hover:border-[#C9A758]/60
              md:p-8
            "
          >

            {/* Number */}
            <span className="
              text-[10px]
              font-light
              tracking-[0.25em]
              text-[#C9A758]
            ">
              0{index + 1}
            </span>


            {/* Title */}
            <h3 className="
              mt-7
              text-lg
              font-medium
              text-[#F2F4F7]
            ">
              {solution.title}
            </h3>


            {/* Description */}
            <p className="
              mt-4
              text-sm
              font-light
              leading-7
              text-[#8FA2BD]
            ">
              {solution.description}
            </p>


            {/* Arrow */}
            <Link
              to={solution.link}
              className="
                mt-7
                inline-flex
                items-center
                gap-2
                text-[10px]
                font-medium
                uppercase
                tracking-[0.2em]
                text-[#C4CDDA]
                transition-colors
                duration-300
                group-hover:text-[#C9A758]
              "
            >
              Explore
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

          </motion.div>

        ))}

      </div>

    </motion.div>

  </div>

</section>

{/* =========================================================
    WEB DEVELOPMENT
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
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-4">

        <span className="text-[10px] font-light tracking-[0.25em] text-[#C9A758]">
          01
        </span>

        <span className="h-px w-8 bg-[#C9A758]" />

      </div>

      <h2 className="text-3xl font-medium text-[#F2F4F7] sm:text-4xl md:text-5xl">
        Web Development
      </h2>

      <p className="mt-6 text-sm font-light leading-8 tracking-wide text-[#8FA2BD] sm:text-base">
        Digital experiences and web platforms designed to establish your
        presence, serve your customers, and support the way your organisation
        operates.
      </p>

    </motion.div>


    {/* Service Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {webServices.map((service, index) => (

  <motion.div
    key={service.title}
    initial={{ opacity: 0, y: 30 }}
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
      relative
      border
      border-[#8FA2BD]/20
      p-8
      pt-10
      transition-all
      duration-500
      hover:border-[#C9A758]/50
      md:p-10
      md:pt-12
    "
  >

    {/* Gold Top Accent */}
    <span className="
      absolute
      left-0
      top-0
      h-px
      w-10
      bg-[#C9A758]
      transition-all
      duration-500
      group-hover:w-full
    " />

    {/* Number */}
    <span className="
      text-[10px]
      font-light
      tracking-[0.25em]
      text-[#8FA2BD]
    ">
      {String(index + 1).padStart(2, "0")}
    </span>

    {/* Service */}
    <h3 className="
      mt-7
      text-lg
      font-medium
      leading-snug
      text-[#F2F4F7]
    ">
      {service.title}
    </h3>

    {/* Description */}
    <p className="
      mt-4
      text-sm
      font-light
      leading-7
      text-[#8FA2BD]
    ">
      {service.description}
    </p>

    {/* Open Modal */}
    <button
      type="button"
      onClick={() => setSelectedService(service)}
      className="
        mt-8
        inline-flex
        items-center
        gap-2
        text-sm
        text-[#8FA2BD]
        transition-all
        duration-300
        hover:translate-x-1
        hover:text-[#C9A758]
      "
      aria-label={`View ${service.title} details`}
    >
      <span>→</span>
      <span className="text-[10px] uppercase tracking-[0.2em]">
        Explore
      </span>
    </button>

  </motion.div>

))}

    </div>

  </div>

</section>

{/* =========================================================
    MOBILE DEVELOPMENT
========================================================= */}

<section className="bg-[#0B2A52] px-6 py-32 md:px-10 md:py-40 lg:px-14">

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
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-4">

        <span className="text-[10px] font-light tracking-[0.25em] text-[#C9A758]">
          02
        </span>

        <span className="h-px w-8 bg-[#C9A758]" />

      </div>


      {/* Heading */}
      <h2 className="
        text-3xl
        font-medium
        text-[#F2F4F7]
        sm:text-4xl
        md:text-5xl
      ">
        Mobile Development
      </h2>


      {/* Description */}
      <p className="
        mt-6
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#8FA2BD]
        sm:text-base
      ">
        Mobile experiences built to help organisations connect with their
        customers, teams, and operations wherever they are.
      </p>

    </motion.div>


    {/* Service Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {mobileServices.map((service, index) => (

        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 30 }}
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
            relative
            overflow-hidden
            border
            border-[#8FA2BD]/20
            p-8
            pl-10
            transition-all
            duration-500
            hover:border-[#C9A758]/50
            md:p-10
            md:pl-12
          "
        >

          {/* Gold Left Accent */}
          <span className="
            absolute
            bottom-0
            left-0
            top-0
            w-px
            bg-[#C9A758]
            transition-all
            duration-500
            group-hover:w-1
          " />


          {/* Number */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#8FA2BD]
          ">
            {String(index + 1).padStart(2, "0")}
          </span>


          {/* Service */}
          <h3 className="
            mt-7
            text-lg
            font-medium
            leading-snug
            text-[#F2F4F7]
          ">
            {service.title}
          </h3>


          {/* Description */}
          <p className="
            mt-4
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {service.description}
          </p>


          {/* Explore */}
          <button
            type="button"
            onClick={() => setSelectedService(service)}
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              text-sm
              text-[#8FA2BD]
              transition-all
              duration-300
              hover:translate-x-1
              hover:text-[#C9A758]
            "
            aria-label={`Explore ${service.title}`}
          >

            <span>→</span>

            <span className="
              text-[10px]
              uppercase
              tracking-[0.2em]
            ">
              Explore
            </span>

          </button>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    MANAGEMENT SYSTEMS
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
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-4">

        <span className="text-[10px] font-light tracking-[0.25em] text-[#C9A758]">
          03
        </span>

        <span className="h-px w-8 bg-[#C9A758]" />

      </div>


      {/* Heading */}
      <h2 className="
        text-3xl
        font-medium
        text-[#F2F4F7]
        sm:text-4xl
        md:text-5xl
      ">
        Management Systems
      </h2>


      {/* Description */}
      <p className="
        mt-6
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#8FA2BD]
        sm:text-base
      ">
        Digital systems that bring your organisation's information, people,
        and operations together in one connected environment.
      </p>

    </motion.div>


    {/* Service Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {managementServices.map((service, index) => (

        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 30 }}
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
            relative
            border
            border-[#8FA2BD]/20
            p-8
            md:p-10
          "
        >

          {/* Inner Border */}
          <span className="
            pointer-events-none
            absolute
            inset-1
            border
            border-[#8FA2BD]/10
            transition-all
            duration-500
            group-hover:border-[#C9A758]/30
          " />


          {/* Content */}
          <div className="relative">

            {/* Number */}
            <span className="
              text-[10px]
              font-light
              tracking-[0.25em]
              text-[#C9A758]
            ">
              {String(index + 1).padStart(2, "0")}
            </span>


            {/* Service */}
            <h3 className="
              mt-7
              text-lg
              font-medium
              leading-snug
              text-[#F2F4F7]
            ">
              {service.title}
            </h3>


            {/* Description */}
            <p className="
              mt-4
              text-sm
              font-light
              leading-7
              text-[#8FA2BD]
            ">
              {service.description}
            </p>


            {/* Explore */}
            <button
              type="button"
              onClick={() => setSelectedService(service)}
              className="
                mt-8
                inline-flex
                items-center
                gap-2
                text-sm
                text-[#8FA2BD]
                transition-all
                duration-300
                hover:translate-x-1
                hover:text-[#C9A758]
              "
              aria-label={`Explore ${service.title}`}
            >

              <span>→</span>

              <span className="
                text-[10px]
                uppercase
                tracking-[0.2em]
              ">
                Explore
              </span>

            </button>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    CLOUD & DIGITAL INFRASTRUCTURE
========================================================= */}

<section className="bg-[#0B2A52] px-6 py-32 md:px-10 md:py-40 lg:px-14">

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
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-4">

        <span className="text-[10px] font-light tracking-[0.25em] text-[#C9A758]">
          04
        </span>

        <span className="h-px w-8 bg-[#C9A758]" />

      </div>

      <h2 className="text-3xl font-medium text-[#F2F4F7] sm:text-4xl md:text-5xl">
        Cloud & Digital Infrastructure
      </h2>

      <p className="mt-6 text-sm font-light leading-8 tracking-wide text-[#8FA2BD] sm:text-base">
        Reliable digital infrastructure that keeps your websites,
        applications, databases, and online operations running securely.
      </p>

    </motion.div>


    {/* Service Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {cloudServices.map((service, index) => (

        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 30 }}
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
            relative
            border
            border-[#8FA2BD]/20
            p-8
            transition-all
            duration-500
            hover:border-[#C9A758]/50
            md:p-10
          "
        >

          {/* Faded Corner Accent */}
          <span className="
            absolute
            right-0
            top-0
            h-10
            w-10
            border-r
            border-t
            border-[#C9A758]/40
            transition-all
            duration-500
            group-hover:h-16
            group-hover:w-16
            group-hover:border-[#C9A758]
          " />


          {/* Number */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#8FA2BD]
          ">
            {String(index + 1).padStart(2, "0")}
          </span>


          {/* Service */}
          <h3 className="
            mt-7
            text-lg
            font-medium
            leading-snug
            text-[#F2F4F7]
          ">
            {service.title}
          </h3>


          {/* Description */}
          <p className="
            mt-4
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {service.description}
          </p>


          {/* Explore */}
          <button
            type="button"
            onClick={() => setSelectedService(service)}
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              text-sm
              text-[#8FA2BD]
              transition-all
              duration-300
              hover:translate-x-1
              hover:text-[#C9A758]
            "
          >

            <span>→</span>

            <span className="
              text-[10px]
              uppercase
              tracking-[0.2em]
            ">
              Explore
            </span>

          </button>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    AI SOLUTIONS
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
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-4">

        <span className="text-[10px] font-light tracking-[0.25em] text-[#C9A758]">
          05
        </span>

        <span className="h-px w-8 bg-[#C9A758]" />

      </div>


      {/* Heading */}
      <h2 className="
        text-3xl
        font-medium
        text-[#F2F4F7]
        sm:text-4xl
        md:text-5xl
      ">
        AI Solutions
      </h2>


      {/* Description */}
      <p className="
        mt-6
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#8FA2BD]
        sm:text-base
      ">
        Intelligent technology designed to help organisations serve customers,
        automate processes, and work smarter.
      </p>

    </motion.div>


    {/* Service Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {aiServices.map((service, index) => (

        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 30 }}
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
            relative
            overflow-hidden
            border
            border-[#8FA2BD]/20
            p-8
            transition-all
            duration-500
            hover:border-[#C9A758]/50
            md:p-10
          "
        >

          {/* Gold Bottom Accent */}
          <span className="
            absolute
            bottom-0
            left-0
            h-px
            w-10
            bg-[#C9A758]
            transition-all
            duration-500
            group-hover:w-full
          " />


          {/* Number */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#C9A758]
          ">
            {String(index + 1).padStart(2, "0")}
          </span>


          {/* Service */}
          <h3 className="
            mt-7
            text-lg
            font-medium
            leading-snug
            text-[#F2F4F7]
          ">
            {service.title}
          </h3>


          {/* Description */}
          <p className="
            mt-4
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {service.description}
          </p>


          {/* Explore */}
          <button
            type="button"
            onClick={() => setSelectedService(service)}
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              text-sm
              text-[#8FA2BD]
              transition-all
              duration-300
              hover:translate-x-1
              hover:text-[#C9A758]
            "
            aria-label={`Explore ${service.title}`}
          >

            <span>→</span>

            <span className="
              text-[10px]
              uppercase
              tracking-[0.2em]
            ">
              Explore
            </span>

          </button>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    DIGITAL GROWTH
========================================================= */}

<section className="bg-[#0B2A52] px-6 py-32 md:px-10 md:py-40 lg:px-14">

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
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-4">

        <span className="text-[10px] font-light tracking-[0.25em] text-[#C9A758]">
          06
        </span>

        <span className="h-px w-8 bg-[#C9A758]" />

      </div>


      {/* Heading */}
      <h2 className="
        text-3xl
        font-medium
        text-[#F2F4F7]
        sm:text-4xl
        md:text-5xl
      ">
        Digital Growth
      </h2>


      {/* Description */}
      <p className="
        mt-6
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#8FA2BD]
        sm:text-base
      ">
        Digital strategies designed to increase visibility, connect with your
        audience, and create meaningful opportunities for growth.
      </p>

    </motion.div>


    {/* Service Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {growthServices.map((service, index) => (

        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 30 }}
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
            relative
            border
            border-[#8FA2BD]/20
            p-8
            transition-all
            duration-500
            hover:border-[#C9A758]/50
            md:p-10
          "
        >

          {/* Gold Corner Accent */}
          <span className="
            absolute
            right-0
            top-0
            h-px
            w-10
            bg-[#C9A758]
            transition-all
            duration-500
            group-hover:w-20
          " />


          {/* Number */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#8FA2BD]
          ">
            {String(index + 1).padStart(2, "0")}
          </span>


          {/* Service */}
          <h3 className="
            mt-7
            text-lg
            font-medium
            leading-snug
            text-[#F2F4F7]
          ">
            {service.title}
          </h3>


          {/* Description */}
          <p className="
            mt-4
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {service.description}
          </p>


          {/* Explore */}
          <button
            type="button"
            onClick={() => setSelectedService(service)}
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              text-sm
              text-[#8FA2BD]
              transition-all
              duration-300
              hover:translate-x-1
              hover:text-[#C9A758]
            "
            aria-label={`Explore ${service.title}`}
          >

            <span>→</span>

            <span className="
              text-[10px]
              uppercase
              tracking-[0.2em]
            ">
              Explore
            </span>

          </button>

        </motion.div>

      ))}

    </div>

  </div>

</section>


{/* =========================================================
    SERVICE MODAL
========================================================= */}

{selectedService && (

  <div
    className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-[#020B18]/80
      px-5
      py-8
      backdrop-blur-sm
    "
    onClick={() => setSelectedService(null)}
  >

    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={(event) => event.stopPropagation()}
      className="
        relative
        max-h-[90vh]
        w-full
        max-w-4xl
        overflow-y-auto
        border
        border-[#8FA2BD]/20
        bg-[#0B2A52]
        p-8
        md:p-12
      "
    >

      {/* Close */}
      <button
        type="button"
        onClick={() => setSelectedService(null)}
        className="
          absolute
          right-6
          top-6
          text-xl
          font-light
          text-[#8FA2BD]
          transition-colors
          duration-300
          hover:text-[#C9A758]
        "
        aria-label="Close modal"
      >
        ×
      </button>


      {/* Modal Content */}
      <div className="max-w-2xl">

        <span className="
          text-[10px]
          font-light
          uppercase
          tracking-[0.3em]
          text-[#C9A758]
        ">
          Web Development
        </span>

        <h2 className="
          mt-6
          text-3xl
          font-medium
          text-[#F2F4F7]
          sm:text-4xl
        ">
          {selectedService.title}
        </h2>

        <div className="mt-6 h-px w-12 bg-[#C9A758]" />

        <p className="
          mt-7
          text-sm
          font-light
          leading-8
          text-[#C4CDDA]
        ">
          {selectedService.description}
        </p>

        <div className="mt-10">

          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Let's build it
          </p>

          <p className="
            mt-4
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            Tell us about your requirements and we'll help you determine
            the right solution for your organisation.
          </p>

        </div>

        <Link
          to="/contact"
          onClick={() => setSelectedService(null)}
          className="
            mt-8
            inline-flex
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
          Inquire About This Service
        </Link>

      </div>

    </motion.div>

  </div>

)}


    </main>
  );
};

export default Services;