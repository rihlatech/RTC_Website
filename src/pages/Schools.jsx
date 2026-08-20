import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import schoolPackages from "../data/schoolPackages";

import servicesTower from "../assets/services-tower.jpg";


/* =========================================================
   SCHOOLS PAGE
========================================================= */

const Schools = () => {

  const [selectedPackage, setSelectedPackage] = useState(null);


  return (
    <main>

  {/* =========================================================
      SCHOOL HERO
  ========================================================= */}

  <section className="
    relative
    overflow-hidden
    bg-[#071A35]
    px-6
    py-36
    md:px-10
    md:py-48
    lg:px-14
  ">

    {/* Background Image */}
    <div className="absolute inset-0">

      <img
        src={servicesTower}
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
      bg-[#071A35]/55
    " />


    {/* Vertical Fade */}
    <div className="
      absolute
      inset-0
      bg-gradient-to-b
      from-[#071A35]/10
      via-[#071A35]/55
      to-[#0B2A52]
    " />


    {/* Side Fade */}
    <div className="
      absolute
      inset-0
      bg-gradient-to-r
      from-[#071A35]/75
      via-[#071A35]/30
      to-[#071A35]/45
    " />


    {/* Content */}
    <div className="
      relative
      mx-auto
      max-w-7xl
    ">

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="max-w-4xl"
      >

        <p className="
          text-[10px]
          font-medium
          uppercase
          tracking-[0.35em]
          text-[#C9A758]
        ">
          RTC For Schools
        </p>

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
          Digital solutions built for modern schools.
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
          RTC works closely with private schools to strengthen their digital
          presence, streamline operations, improve communication, and create
          technology that supports long-term growth.
        </p>


        {/* CTAs */}
        <div className="
          mt-10
          flex
          flex-col
          gap-4
          sm:flex-row
        ">

          <Link
            to="#school-packages"
            className="
              inline-flex
              items-center
              justify-center
              border
              border-[#C9A758]
              bg-[#C9A758]
              px-8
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
            Explore School Packages
          </Link>


          <Link
            to="/contact"
            className="
              inline-flex
              items-center
              justify-center
              border
              border-[#C4CDDA]/40
              bg-transparent
              px-8
              py-4
              text-[10px]
              font-medium
              uppercase
              tracking-[0.22em]
              text-[#F2F4F7]
              transition-all
              duration-300
              hover:border-[#C9A758]
              hover:text-[#C9A758]
            "
          >
            Talk To RTC
          </Link>

        </div>


        {/* Accent */}
        <div className="
          mt-10
          h-px
          w-16
          bg-[#C9A758]
        " />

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
    WHY RTC FOR SCHOOLS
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
        Why RTC For Schools?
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
        More than a school website.
      </h2>

      <p className="
        mt-7
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#C4CDDA]
        sm:text-base
      ">
        Private schools need more than a beautiful website. They need
        technology that helps them communicate, operate efficiently,
        attract families, and grow.
      </p>

    </motion.div>


    {/* Three Pillars */}
    <div className="mt-20 grid gap-5 md:grid-cols-3">

      {[
        {
          number: "01",
          title: "Be Visible",
          description:
            "Professional websites, SEO, Google presence, and digital marketing designed to help your school reach more families.",
        },
        {
          number: "02",
          title: "Stay Connected",
          description:
            "Digital tools that make it easier for schools to communicate with parents, students, and their wider community.",
        },
        {
          number: "03",
          title: "Work Smarter",
          description:
            "Management systems, cloud infrastructure, AI, and automation designed to simplify school operations.",
        },
      ].map((item, index) => (

        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -5 }}
          className="border border-[#8FA2BD]/20 p-8 transition-all duration-500 hover:border-[#C9A758]/50"
        >
          <span className="text-[10px] font-light tracking-[0.3em] text-[#C9A758]">
            {item.number}
          </span>

          <h3 className="mt-7 text-2xl font-medium text-[#F2F4F7]">
            {item.title}
          </h3>

          <p className="mt-5 text-sm font-light leading-7 text-[#8FA2BD]">
            {item.description}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    SCHOOL PACKAGES
========================================================= */}

<section className="bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    {/* =====================================================
        SECTION INTRODUCTION
    ===================================================== */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-16 max-w-3xl"
    >

      <p className="
        text-[10px]
        font-medium
        uppercase
        tracking-[0.35em]
        text-[#C9A758]
      ">
        School Packages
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
        Technology and digital growth for your school.
      </h2>


      <p className="
        mt-7
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#C4CDDA]
        sm:text-base
      ">
        Every package combines technology with ongoing digital growth.
        Choose the level of support that matches where your school is today
        and where you want it to go next.
      </p>

    </motion.div>


    {/* =====================================================
        PACKAGE CARDS
    ===================================================== */}

    <div className="grid gap-6 lg:grid-cols-3">

      {schoolPackages.map((pkg, index) => (

        <motion.article
          key={pkg.id}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.8,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -6 }}
          className={`
            group
            relative
            flex
            min-h-[720px]
            flex-col
            border
            p-8
            transition-all
            duration-500
            md:p-10
            ${
              index === 1
                ? "border-[#C9A758]/30 hover:border-[#C9A758]/70"
                : "border-[#8FA2BD]/20 hover:border-[#C9A758]/50"
            }
          `}
        >

          {/* =================================================
              GOLD TOP ACCENT
          ================================================= */}

          <span
            className={`
              absolute
              left-0
              top-0
              h-px
              bg-[#C9A758]
              transition-all
              duration-500

              ${
                index === 1
                  ? "w-full"
                  : "w-12 group-hover:w-full"
              }
            `}
          />


          {/* =================================================
              PACKAGE NUMBER
          ================================================= */}

          <span className="
            text-[10px]
            font-light
            tracking-[0.3em]
            text-[#8FA2BD]
          ">
            {pkg.number}
          </span>


          {/* =================================================
              PACKAGE NAME
          ================================================= */}

          <h3 className="
            mt-7
            text-2xl
            font-medium
            tracking-tight
            text-[#F2F4F7]
          ">
            {pkg.name}
          </h3>


          {/* =================================================
              TAGLINE
          ================================================= */}

          <p className="
            mt-4
            max-w-sm
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {pkg.tagline}
          </p>


          {/* =================================================
              SCHOOL WEBSITE VALUE
          ================================================= */}

          <div className="mt-8">

            <p className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.3em]
              text-[#C9A758]
            ">
              {pkg.websiteType}
            </p>

            <p className="
              mt-2
              text-xs
              font-light
              tracking-wide
              text-[#8FA2BD]
            ">
              {pkg.websiteValue}
            </p>

          </div>


          {/* Price */}

          <div className="mt-8">

            <div className="flex items-baseline gap-2">

              <p className="
                text-3xl
                font-medium
                text-[#F2F4F7]
              ">
                {pkg.price}
              </p>

              {pkg.period && (
                <span className="
                  text-xs
                  font-light
                  tracking-wide
                  text-[#8FA2BD]
                ">
                  {pkg.period}
                </span>
              )}

            </div>

          </div>


          {/* =================================================
              DIVIDER
          ================================================= */}

          <div className="
            mt-8
            h-px
            w-full
            bg-[#8FA2BD]/10
          " />


          {/* =================================================
              WEBSITE / TECHNOLOGY
          ================================================= */}

          <div className="mt-8">

            <p className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#C9A758]
            ">
              {index === 2 ? "Technology Solutions" : "Website Includes"}
            </p>

            <ul className="mt-5 space-y-3">
              {pkg.websiteIncludes?.map((item) => (
                <li
                  key={item}
                  className="
                    flex
                    gap-3
                    text-sm
                    font-light
                    leading-6
                    text-[#C4CDDA]
                  "
                >
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#C9A758]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>


          {/* =================================================
              DIGITAL GROWTH
          ================================================= */}

          <div className="mt-10 border-t border-[#8FA2BD]/10 pt-8">
            <p className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#C9A758]
            ">
              Digital Growth
            </p>

            <ul className="mt-5 space-y-3">
              {pkg.digitalGrowth?.slice(0, 6).map((item) => (
                <li
                  key={item}
                  className="
                    flex
                    gap-3
                    text-sm
                    font-light
                    leading-6
                    text-[#C4CDDA]
                  "
                >
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#C9A758]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>


          {/* Bottom Area */}

          <div className="mt-auto pt-10">
            <button
              type="button"
              onClick={() => setSelectedPackage(pkg)}
              className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C4CDDA] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#C9A758]"
            >
              Explore Package
              <span className="text-sm">-&gt;</span>
            </button>
          </div>

        </motion.article>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    SCHOOL TECHNOLOGY SERVICES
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
        School Technology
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
        Technology that supports the whole school.
      </h2>

      <p className="
        mt-7
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#C4CDDA]
        sm:text-base
      ">
        From digital presence and school management to communication,
        AI, automation, and cloud infrastructure, RTC can build technology
        around the way your school operates.
      </p>

    </motion.div>


    {/* Technology Cards */}
    <div className="mt-20 grid gap-6 md:grid-cols-3">

      {[
        {
          number: "01",
          title: "Web & Digital Presence",
          description:
            "Build a professional online presence that helps your school communicate, attract families, and stay visible.",
          items: [
            "School websites",
            "SEO",
            "Google Business",
            "Digital marketing",
            "Content management",
          ],
        },

        {
          number: "02",
          title: "School Management",
          description:
            "Digital systems that help schools organise daily operations and manage information more efficiently.",
          items: [
            "Student management",
            "Fees management",
            "Attendance",
            "Examinations",
            "Parent & teacher portals",
          ],
        },

        {
          number: "03",
          title: "Custom School Solutions",
          description:
            "Technology designed around your school's specific requirements, workflows, challenges, and long-term goals.",
          items: [
            "AI & automation",
            "Communication systems",
            "Cloud infrastructure",
            "Custom dashboards",
            "Integrated platforms",
          ],
        },
      ].map((service, index) => (

        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -5 }}
          className="
            group
            relative
            min-h-[390px]
            border
            border-[#8FA2BD]/20
            p-8
            transition-all
            duration-500
            hover:border-[#C9A758]/50
            md:p-10
          "
        >

          {/* Gold Accent */}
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
            tracking-[0.3em]
            text-[#C9A758]
          ">
            {service.number}
          </span>


          {/* Title */}
          <h3 className="
            mt-8
            text-xl
            font-medium
            leading-snug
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


          {/* Services */}
          <div className="mt-7 space-y-3">

            {service.items.map((item) => (

              <div
                key={item}
                className="
                  flex
                  items-center
                  gap-3
                  text-xs
                  font-light
                  text-[#C4CDDA]
                "
              >

                <span className="h-px w-4 bg-[#C9A758]" />

                {item}

              </div>

            ))}

          </div>


          {/* Explore */}
          <Link
            to="/contact"
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              text-[10px]
              font-medium
              uppercase
              tracking-[0.22em]
              text-[#8FA2BD]
              transition-all
              duration-300
              hover:translate-x-1
              hover:text-[#C9A758]
            "
          >
            Discuss Your Needs
            <span className="text-sm">
              →
            </span>
          </Link>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    FINAL SCHOOL CTA
========================================================= */}

<section className="relative overflow-hidden bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  {/* Background Glow */}
  <div className="
    pointer-events-none
    absolute
    right-0
    top-0
    h-96
    w-96
    bg-[#123D70]/30
    blur-3xl
  " />

  <div className="relative mx-auto max-w-4xl text-center">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >

      {/* Label */}
      <p className="
        text-[10px]
        font-medium
        uppercase
        tracking-[0.35em]
        text-[#C9A758]
      ">
        Build With RTC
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
        Let's build a better digital future for your school.
      </h2>


      {/* Description */}
      <p className="
        mx-auto
        mt-7
        max-w-2xl
        text-sm
        font-light
        leading-8
        tracking-wide
        text-[#C4CDDA]
        sm:text-base
      ">
        Whether you need your first professional school website or a complete
        digital school management ecosystem, RTC can help you plan and build
        the right solution.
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

  </div>

</section>

{/* =========================================================
    SCHOOL PACKAGE MODAL
========================================================= */}

{selectedPackage && (
  <div
    className="
      fixed
      inset-0
      z-[100]
      flex
      items-center
      justify-center
      bg-[#020B18]/80
      px-5
      py-8
      backdrop-blur-sm
    "
    onClick={() => setSelectedPackage(null)}
  >

    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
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
        shadow-2xl
        md:p-12
      "
    >

      {/* =====================================================
          CLOSE BUTTON
      ===================================================== */}

      <button
        type="button"
        onClick={() => setSelectedPackage(null)}
        className="
          absolute
          right-6
          top-6
          flex
          h-9
          w-9
          items-center
          justify-center
          border
          border-[#8FA2BD]/20
          text-xl
          font-light
          text-[#8FA2BD]
          transition-all
          duration-300
          hover:border-[#C9A758]/50
          hover:text-[#C9A758]
        "
        aria-label="Close package details"
      >
        ×
      </button>


      {/* =====================================================
          PACKAGE HEADER
      ===================================================== */}

      <div className="pr-12">

        <p className="
          text-[10px]
          font-medium
          uppercase
          tracking-[0.3em]
          text-[#C9A758]
        ">
          Package {selectedPackage.number}
        </p>


        <h2 className="
          mt-5
          text-3xl
          font-medium
          leading-tight
          text-[#F2F4F7]
          sm:text-4xl
        ">
          {selectedPackage.name}
        </h2>


        <p className="
          mt-4
          max-w-2xl
          text-sm
          font-light
          leading-7
          text-[#8FA2BD]
          sm:text-base
        ">
          {selectedPackage.tagline}
        </p>


        <div className="
          mt-7
          flex
          items-baseline
          gap-2
        ">

          <p className="
            text-2xl
            font-medium
            text-[#F2F4F7]
            sm:text-3xl
          ">
            {selectedPackage.price}
          </p>

          {selectedPackage.period && (
            <span className="
              text-xs
              font-light
              tracking-wide
              text-[#8FA2BD]
            ">
              {selectedPackage.period}
            </span>
          )}

        </div>


        <div className="
          mt-6
          h-px
          w-14
          bg-[#C9A758]
        " />

      </div>


      {/* =====================================================
          WEBSITE / TECHNOLOGY VALUE
      ===================================================== */}

      {selectedPackage.websiteType && (
        <div className="
          mt-8
          border
          border-[#C9A758]/30
          bg-[#C9A758]/5
          p-5
        ">

          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            {selectedPackage.websiteType}
          </p>

          {selectedPackage.websiteValue && (
            <p className="
              mt-2
              text-sm
              font-light
              leading-7
              text-[#C4CDDA]
            ">
              {selectedPackage.websiteValue}
            </p>
          )}

        </div>
      )}


      {/* =====================================================
          DESCRIPTION
      ===================================================== */}

      {selectedPackage.description && (
        <p className="
          mt-8
          text-sm
          font-light
          leading-8
          text-[#C4CDDA]
        ">
          {selectedPackage.description}
        </p>
      )}


      {/* =====================================================
          WEBSITE / TECHNOLOGY INCLUDES
      ===================================================== */}

      {selectedPackage.websiteIncludes?.length > 0 && (
        <div className="mt-12">
          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            {selectedPackage.number === "03" ? "Technology Solutions" : "Website Includes"}
          </p>

          <p className="
            mt-3
            max-w-2xl
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            The school technology solution included in this package.
          </p>

          <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {selectedPackage.websiteIncludes.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex items-start gap-3 text-sm font-light leading-6 text-[#C4CDDA]"
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 bg-[#C9A758]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* =====================================================
          DIGITAL GROWTH
      ===================================================== */}

      {selectedPackage.digitalGrowth?.length > 0 && (
        <div className="mt-14 border-t border-[#8FA2BD]/10 pt-12">
          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Digital Growth
          </p>

          <h3 className="mt-4 text-2xl font-medium text-[#F2F4F7]">
            Ongoing digital growth.
          </h3>

          <p className="
            mt-3
            max-w-2xl
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            We help your school stay visible, active, and competitive online.
          </p>

          <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {selectedPackage.digitalGrowth.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="
                  flex
                  items-start
                  gap-3
                  text-sm
                  font-light
                  leading-6
                  text-[#C4CDDA]
                "
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 bg-[#C9A758]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* =====================================================
          INFRASTRUCTURE
      ===================================================== */}

      {selectedPackage.infrastructureIncludes?.length > 0 && (
        <div className="mt-12">
          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Infrastructure and Support
          </p>

          <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {selectedPackage.infrastructureIncludes.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex items-start gap-3 text-sm font-light leading-6 text-[#C4CDDA]"
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 bg-[#C9A758]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* =====================================================
          PACKAGE NOTE
      ===================================================== */}

      {selectedPackage.note && (
        <div className="mt-12 border-t border-[#8FA2BD]/10 pt-7">
          <p className="text-xs font-light leading-7 text-[#8FA2BD]">
            {selectedPackage.note}
          </p>
        </div>
      )}


      {/* =====================================================
          AVAILABILITY
      ===================================================== */}

      {selectedPackage.availability && (
        <p className="
          mt-4
          text-[10px]
          font-medium
          uppercase
          tracking-[0.2em]
          text-[#C9A758]
        ">
          {selectedPackage.availability}
        </p>
      )}


      {/* =====================================================
          CTA
      ===================================================== */}

      <div className="mt-10">

        <Link
          to="/contact"
          onClick={() => setSelectedPackage(null)}
          className="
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
          Discuss This Package
        </Link>

      </div>

    </motion.div>

  </div>
)}







</main>
  );
};


export default Schools;



