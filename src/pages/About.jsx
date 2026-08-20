import { motion } from "framer-motion";
import ceoImage from "../assets/CEO-Image-3.png";
import aboutImage from "../assets/About.jpg";
import { Link } from "react-router-dom";


const About = () => {

  return (
    <main>
{/* =========================================================
    ABOUT HERO
========================================================= */}

<section className="relative overflow-hidden bg-[#071A35] px-6 py-36 md:px-10 md:py-48 lg:px-14">

  {/* Background Image */}
  <div className="absolute inset-0">

    <img
      src={aboutImage}
      alt=""
      className="
        h-full
        w-full
        object-cover
        object-center
      "
    />

  </div>


  {/* Royal Blue Overlay */}
  <div className="
    absolute
    inset-0
    bg-[#071A35]/60
  " />


  {/* Vertical Fade */}
  <div className="
    absolute
    inset-0
    bg-gradient-to-b
    from-[#071A35]/25
    via-[#071A35]/55
    to-[#071A35]
  " />


  {/* Side Fade */}
  <div className="
    absolute
    inset-0
    bg-gradient-to-r
    from-[#071A35]/70
    via-[#071A35]/30
    to-[#071A35]/50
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
        About RTC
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
        Technology built with purpose.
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
        We build digital solutions that help organisations establish
        stronger digital foundations, operate more efficiently, and
        create meaningful opportunities for growth.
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
    WHO WE ARE
========================================================= */}
<section className="bg-[#0B2A52] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

      {/* Left */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <div className="flex items-center gap-4">

          <span className="
            text-[10px]
            font-light
            tracking-[0.25em]
            text-[#C9A758]
          ">
            01
          </span>

          <span className="h-px w-8 bg-[#C9A758]" />

        </div>

        <h2 className="
          mt-7
          text-3xl
          font-medium
          leading-tight
          text-[#F2F4F7]
          sm:text-4xl
          md:text-5xl
        ">
          Who We Are
        </h2>

      </motion.div>


      {/* Right */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.8,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="max-w-3xl"
      >

        <p className="
          text-base
          font-light
          leading-8
          tracking-wide
          text-[#C4CDDA]
          sm:text-lg
        ">
          RihlaTech Company is a technology and digital solutions company
          focused on helping organisations build stronger digital
          foundations.
        </p>

        <p className="
          mt-7
          text-sm
          font-light
          leading-8
          tracking-wide
          text-[#8FA2BD]
          sm:text-base
        ">
          From professional websites and mobile applications to management
          systems, cloud infrastructure, artificial intelligence, and
          digital growth, we bring different areas of technology together
          to solve real organisational challenges.
        </p>

        <p className="
          mt-7
          text-sm
          font-light
          leading-8
          tracking-wide
          text-[#8FA2BD]
          sm:text-base
        ">
          We believe good technology should be practical, scalable, and
          built around the people who use it. That's why we work closely
          with our clients to understand where they are, where they want
          to go, and what technology can do to help them get there.
        </p>


        {/* Small statement */}
        <div className="
          mt-10
          border-l
          border-[#C9A758]
          pl-6
        ">

          <p className="
            text-sm
            font-medium
            leading-7
            text-[#F2F4F7]
            sm:text-base
          ">
            Technology is not the goal.
            <br />
            <span className="text-[#C9A758]">
              What it enables is.
            </span>
          </p>

        </div>

      </motion.div>

    </div>

  </div>

</section>



{/* =========================================================
    FOUNDER / CEO
========================================================= */}

<section className="bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        grid
        overflow-hidden
        border
        border-[#8FA2BD]/20
        lg:grid-cols-[1fr_0.85fr]
      "
    >

      {/* =====================================================
          TEXT
      ===================================================== */}

      <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">

        {/* Label */}
        <p className="
          text-[10px]
          font-medium
          uppercase
          tracking-[0.35em]
          text-[#C9A758]
        ">
          The Founder
        </p>


        {/* Heading */}
        <h2 className="
          mt-6
          text-3xl
          font-medium
          leading-tight
          text-[#F2F4F7]
          sm:text-4xl
          md:text-5xl
        ">
          Building technology with purpose.
        </h2>


        {/* Accent */}
        <div className="mt-8 h-px w-12 bg-[#C9A758]" />


        {/* Description */}
        <p className="
          mt-7
          text-sm
          font-light
          leading-8
          tracking-wide
          text-[#C4CDDA]
          sm:text-base
        ">
          RihlaTech Company was founded with a simple belief — technology
          should solve real problems and create real opportunities for the
          people and organisations using it.
        </p>

        <p className="
          mt-5
          text-sm
          font-light
          leading-8
          tracking-wide
          text-[#8FA2BD]
          sm:text-base
        ">
          Our approach is centred around understanding the organisation
          first, then building technology around its people, processes,
          customers, and goals.
        </p>


        {/* Founder Information */}
        <div className="mt-10">

          <p className="
            text-base
            font-medium
            text-[#F2F4F7]
          ">
            Eugene Mungai
          </p>

          <p className="
            mt-1
            text-[10px]
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Founder & CEO
          </p>

        </div>

      </div>


      {/* =====================================================
          CEO IMAGE
      ===================================================== */}

      <div className="
        relative
        min-h-[420px]
        overflow-hidden
        border-t
        border-[#8FA2BD]/20
        lg:min-h-[620px]
        lg:border-l
        lg:border-t-0
      ">

        <img
          src={ceoImage}
          alt="Founder and CEO of RihlaTech Company"
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            object-center
            transition-transform
            duration-700
            hover:scale-[1.02]
          "
        />


        {/* Image Overlay */}
        <div className="
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-t
          from-[#071A35]/65
          via-transparent
          to-transparent
        " />


        {/* Image Label */}
        <div className="
          absolute
          bottom-6
          left-6
          border
          border-[#C9A758]/40
          bg-[#071A35]/70
          px-5
          py-3
          backdrop-blur-sm
        ">

          <p className="
            text-[9px]
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            RihlaTech Company
          </p>

        </div>

      </div>

    </motion.div>

  </div>

</section>

{/* =========================================================
    OUR APPROACH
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
      className="max-w-3xl"
    >

      <p className="
        text-[10px]
        font-medium
        uppercase
        tracking-[0.35em]
        text-[#C9A758]
      ">
        Our Approach
      </p>

      <h2 className="
        mt-6
        text-3xl
        font-medium
        leading-tight
        text-[#F2F4F7]
        sm:text-4xl
        md:text-5xl
      ">
        Simple thinking. Practical technology.
      </h2>

      <p className="
        mt-7
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#8FA2BD]
        sm:text-base
      ">
        Every project starts with understanding the problem before deciding
        what technology should be used to solve it.
      </p>

    </motion.div>


    {/* Approach Cards */}
    <div className="mt-16 grid gap-5 md:grid-cols-3">

      {[
        {
          number: "01",
          title: "Understand",
          description:
            "We first understand your organisation, your challenges, your users, and what you are trying to achieve.",
        },
        {
          number: "02",
          title: "Build",
          description:
            "We design and develop a solution around your actual requirements, keeping the experience practical and easy to use.",
        },
        {
          number: "03",
          title: "Grow",
          description:
            "We build with the future in mind, creating solutions that can evolve as your organisation grows and its needs change.",
        },
      ].map((approach, index) => (

        <motion.div
          key={approach.number}
          initial={{ opacity: 0, y: 30 }}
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

          {/* Top Accent */}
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
            text-[#C9A758]
          ">
            {approach.number}
          </span>


          {/* Title */}
          <h3 className="
            mt-8
            text-xl
            font-medium
            text-[#F2F4F7]
          ">
            {approach.title}
          </h3>


          {/* Description */}
          <p className="
            mt-5
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {approach.description}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    WHY RTC
========================================================= */}

<section className="bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <p className="
          text-[10px]
          font-medium
          uppercase
          tracking-[0.35em]
          text-[#C9A758]
        ">
          Why RTC
        </p>

        <h2 className="
          mt-6
          text-3xl
          font-medium
          leading-tight
          text-[#F2F4F7]
          sm:text-4xl
          md:text-5xl
        ">
          Technology that makes sense.
        </h2>

      </motion.div>


      {/* Points */}
      <div className="grid gap-8 sm:grid-cols-2">

        {[
          {
            number: "01",
            title: "Built Around You",
            description:
              "We don't force organisations into generic solutions. We build around your needs, workflows, and goals.",
          },
          {
            number: "02",
            title: "Practical Solutions",
            description:
              "Our focus is on technology that solves real problems and creates measurable value.",
          },
          {
            number: "03",
            title: "One Technology Partner",
            description:
              "From websites and systems to cloud, AI, and digital growth, we bring multiple capabilities under one roof.",
          },
          {
            number: "04",
            title: "Built For Growth",
            description:
              "We think beyond the initial project and create solutions that can evolve alongside your organisation.",
          },
        ].map((item, index) => (

          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.08,
            }}
            className="
              border-t
              border-[#8FA2BD]/20
              pt-6
            "
          >

            <span className="
              text-[10px]
              tracking-[0.25em]
              text-[#C9A758]
            ">
              {item.number}
            </span>

            <h3 className="
              mt-5
              text-base
              font-medium
              text-[#F2F4F7]
            ">
              {item.title}
            </h3>

            <p className="
              mt-3
              text-sm
              font-light
              leading-7
              text-[#8FA2BD]
            ">
              {item.description}
            </p>

          </motion.div>

        ))}

      </div>

    </div>

  </div>

</section>

{/* =========================================================
    ABOUT CTA
========================================================= */}

<section className="relative overflow-hidden bg-[#0B2A52] px-6 py-36 text-center md:px-10 md:py-48">

  {/* Background Glow */}
  <div className="
    pointer-events-none
    absolute
    left-1/2
    top-1/2
    h-[500px]
    w-[500px]
    -translate-x-1/2
    -translate-y-1/2
    rounded-full
    bg-[#123D70]/30
    blur-3xl
  " />


  {/* Content */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative mx-auto max-w-3xl"
  >

    {/* Label */}
    <p className="
      text-[10px]
      font-medium
      uppercase
      tracking-[0.35em]
      text-[#C9A758]
    ">
      Start With RTC
    </p>


    {/* Heading */}
    <h2 className="
      mt-6
      text-4xl
      font-medium
      leading-tight
      text-[#F2F4F7]
      sm:text-5xl
      md:text-6xl
    ">
      Let's build what's next.
    </h2>


    {/* Description */}
    <p className="
      mx-auto
      mt-7
      max-w-xl
      text-sm
      font-light
      leading-8
      tracking-wide
      text-[#C4CDDA]
      sm:text-base
    ">
      Whether you have an idea, a challenge, or an organisation ready
      for its next stage of growth, let's talk about what technology
      can do for you.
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


export default About;