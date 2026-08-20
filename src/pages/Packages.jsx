import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import packages from "../data/packages";
import servicesTower from "../assets/About.jpg";


/* =========================================================
   PACKAGES PAGE
========================================================= */

const Packages = () => {

  const [selectedPackage, setSelectedPackage] = useState(null);


  return (
    <main>

  {/* =========================================================
      PACKAGES HERO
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
      bg-[#071A35]/60
    " />


    {/* Vertical Fade */}
    <div className="
      absolute
      inset-0
      bg-gradient-to-b
      from-[#071A35]/20
      via-[#071A35]/60
      to-[#0B2A52]
    " />


    {/* Side Fade */}
    <div className="
      absolute
      inset-0
      bg-gradient-to-r
      from-[#071A35]/70
      via-[#071A35]/25
      to-[#071A35]/55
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

        {/* Label */}
        <p className="
          text-[10px]
          font-medium
          uppercase
          tracking-[0.35em]
          text-[#C9A758]
        ">
          Our Packages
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
          Solutions built around your organisation.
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
          Choose a package based on where your organisation is today —
          from establishing your digital presence to building advanced
          technology and implementing a complete digital growth strategy.
        </p>


        {/* Package Types */}
        <div className="
          mt-10
          flex
          flex-wrap
          items-center
          gap-x-6
          gap-y-3
        ">

          <span className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#F2F4F7]
          ">
            Businesses
          </span>

          <span className="h-px w-5 bg-[#C9A758]/60" />

          <span className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#F2F4F7]
          ">
            Private Schools
          </span>

          <span className="h-px w-5 bg-[#C9A758]/60" />

          <span className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#F2F4F7]
          ">
            Custom Solutions
          </span>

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
    BUSINESS PACKAGES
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
      className="mb-16 max-w-3xl"
    >

      <p className="
        text-[10px]
        font-medium
        uppercase
        tracking-[0.35em]
        text-[#C9A758]
      ">
        Business Packages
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
        Choose where your business goes next.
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
        Start with a strong digital presence, build a platform that grows
        with your organisation, or create a complete technology and digital
        growth ecosystem.
      </p>

    </motion.div>


    {/* Package Cards */}
    <div className="grid gap-6 lg:grid-cols-3">

      {packages.map((pkg, index) => (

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
              index === 0
                ? "border-[#8FA2BD]/20 hover:border-[#C9A758]/50"
                : index === 1
                ? "border-[#C9A758]/30 hover:border-[#C9A758]/70"
                : "border-[#8FA2BD]/20 hover:border-[#C9A758]/50"
            }
          `}
        >

          {/* Top Accent */}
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


          {/* Package Number */}
          <span className="
            text-[10px]
            font-light
            tracking-[0.3em]
            text-[#8FA2BD]
          ">
            {String(index + 1).padStart(2, "0")}
          </span>


          {/* Package Name */}
          <h3 className="
            mt-7
            text-2xl
            font-medium
            tracking-tight
            text-[#F2F4F7]
          ">
            {pkg.name}
          </h3>


          {/* Tagline */}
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


          {/* FREE WEBSITE */}
          {index < 2 && (
            <div className="mt-8">

              <p className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.3em]
                text-[#C9A758]
              ">
                {index === 0
                  ? "FREE WEBSITE"
                  : "FREE DYNAMIC WEBSITE"}
              </p>

              <p className="
                mt-2
                text-xs
                font-light
                tracking-wide
                text-[#8FA2BD]
              ">
                {index === 0
                  ? "KSh 20,000 value"
                  : "KSh 30,000 value"}
              </p>

            </div>
          )}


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

  {index < 2 && (
    <span className="
      text-xs
      font-light
      tracking-wide
      text-[#8FA2BD]
    ">
      / month
    </span>
  )}

</div>

          </div>


          {/* Divider */}
          <div className="
            mt-8
            h-px
            w-full
            bg-[#8FA2BD]/10
          " />


          {/* Website / Technology */}
          <div className="mt-8">

            <p className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#C9A758]
            ">
              {index === 2
                ? "Technology Solutions"
                : "Website Includes"}
            </p>

            <ul className="mt-5 space-y-3">

              {(index === 0
                ? pkg.websiteIncludes
                : index === 1
                ? pkg.websiteIncludes
                : pkg.technologySolutions
              )?.map((item) => (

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


          <div className="mt-10 border-t border-[#8FA2BD]/10 pt-8">
            <p className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#C9A758]
            ">
              {pkg.marketingTitle || "Digital Marketing"}
            </p>

            <ul className="mt-5 space-y-3">
              {pkg.marketingIncludes?.slice(0, 6).map((item) => (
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

          <div className="mt-auto pt-10">
            <button
              type="button"
              onClick={() => setSelectedPackage(pkg)}
              className="
                inline-flex
                items-center
                gap-3
                text-[10px]
                font-medium
                uppercase
                tracking-[0.22em]
                text-[#C4CDDA]
                transition-all
                duration-300
                group-hover:translate-x-1
                group-hover:text-[#C9A758]
              "
            >
              View Package
              <span className="text-sm">-&gt;</span>
            </button>
          </div>

        </motion.article>

      ))}

    </div>

  </div>

</section>

{/* =========================================================
    SCHOOLS CTA
========================================================= */}

<section className="bg-[#071A35] px-6 py-32 md:px-10 md:py-40 lg:px-14">

  <div className="mx-auto max-w-7xl">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        relative
        overflow-hidden
        border
        border-[#8FA2BD]/20
        px-8
        py-16
        md:px-14
        md:py-20
        lg:px-20
      "
    >

      {/* Background Accent */}
      <div className="
        pointer-events-none
        absolute
        right-0
        top-0
        h-64
        w-64
        bg-[#123D70]/30
        blur-3xl
      " />


      {/* Gold Line */}
      <span className="
        absolute
        left-0
        top-0
        h-px
        w-16
        bg-[#C9A758]
      " />


      <div className="
        relative
        flex
        flex-col
        justify-between
        gap-10
        lg:flex-row
        lg:items-end
      ">

        {/* Content */}
        <div className="max-w-3xl">

          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.35em]
            text-[#C9A758]
          ">
            Private Schools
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
            Building for a school?
          </h2>


          <p className="
            mt-6
            max-w-2xl
            text-sm
            font-light
            leading-8
            tracking-wide
            text-[#8FA2BD]
            sm:text-base
          ">
            Explore dedicated digital solutions designed to help private
            schools strengthen their digital presence, improve communication,
            streamline operations, and grow.
          </p>

        </div>


        {/* CTA */}
        <div className="shrink-0">

          <Link
            to="/schools"
            className="
              inline-flex
              items-center
              gap-4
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

            <span className="
              text-sm
              transition-transform
              duration-300
              group-hover:translate-x-1
            ">
              →
            </span>

          </Link>

        </div>

      </div>

    </motion.div>

  </div>

</section>

{/* =========================================================
    PACKAGE DETAILS MODAL
========================================================= */}


{selectedPackage && (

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
    onClick={() => setSelectedPackage(null)}
  >

    <motion.div
      initial={{
        opacity: 0,
        y: 25,
        scale: 0.98,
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
        md:p-12
      "
    >

      {/* =====================================================
          CLOSE
      ===================================================== */}

      <button
        type="button"
        onClick={() => setSelectedPackage(null)}
        className="
          absolute
          right-6
          top-6
          text-2xl
          font-light
          text-[#8FA2BD]
          transition-colors
          duration-300
          hover:text-[#C9A758]
        "
        aria-label="Close package details"
      >
        ×
      </button>


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="max-w-3xl">

        {/* Package Number */}

        <p className="
          text-[10px]
          font-medium
          uppercase
          tracking-[0.3em]
          text-[#C9A758]
        ">
          Package {selectedPackage.number}
        </p>


        {/* Package Name */}

        <h2 className="
          mt-5
          pr-10
          text-3xl
          font-medium
          leading-tight
          text-[#F2F4F7]
          sm:text-4xl
        ">
          {selectedPackage.name}
        </h2>


        {/* Tagline */}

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


        {/* Price */}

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


        {/* Accent */}

        <div className="
          mt-7
          h-px
          w-12
          bg-[#C9A758]
        " />

      </div>


      {/* =====================================================
          DESCRIPTION
      ===================================================== */}

      {selectedPackage.description && (

        <p className="
          mt-8
          max-w-3xl
          text-sm
          font-light
          leading-8
          text-[#C4CDDA]
        ">
          {selectedPackage.description}
        </p>

      )}


      {/* =====================================================
          FREE WEBSITE
      ===================================================== */}

      {selectedPackage.websiteValue && (

        <div className="
          mt-10
          border
          border-[#C9A758]/30
          bg-[#C9A758]/5
          p-6
        ">

          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.3em]
            text-[#C9A758]
          ">
            {selectedPackage.websiteLabel}
          </p>

          <p className="
            mt-3
            text-sm
            font-light
            text-[#C4CDDA]
          ">
            Included website value:

            <span className="
              ml-2
              text-[#F2F4F7]
            ">
              {selectedPackage.websiteValue}
            </span>
          </p>

        </div>

      )}


      {/* =====================================================
          SOFTWARE / WEBSITE SOLUTION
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
            Website and Software
          </p>

          <p className="
            mt-3
            max-w-2xl
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            The technology solution included in this package.
          </p>

          <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {selectedPackage.websiteIncludes.map((item) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      )}


      {/* =====================================================
          TECHNOLOGY SOLUTIONS — SCALE
      ===================================================== */}

      {selectedPackage.technologySolutions?.length > 0 && (
        <div className="mt-12">
          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Technology Solutions
          </p>

          <p className="
            mt-3
            max-w-2xl
            text-sm
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            Advanced software and technology built around your organisation requirements.
          </p>

          <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {selectedPackage.technologySolutions.map((item) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      )}


      {/* =====================================================
          DIGITAL MARKETING
      ===================================================== */}

      {selectedPackage.marketingIncludes?.length > 0 && (
        <div className="mt-14 border-t border-[#8FA2BD]/10 pt-12">
          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            {selectedPackage.marketingTitle || "Digital Marketing"}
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
            We do not just build the technology. We help your business stay active,
            visible, and competitive online.
          </p>

          <div className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {selectedPackage.marketingIncludes.map((item) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      )}


      {/* =====================================================
          ADDITIONAL SERVICES
      ===================================================== */}

      {selectedPackage.additionalServices && (

        <div className="
          mt-12
          border-t
          border-[#8FA2BD]/10
          pt-10
        ">

          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Additional Marketing Services
          </p>


          <div className="
            mt-5
            flex
            flex-wrap
            gap-3
          ">

            {selectedPackage.additionalServices.map((service) => (

              <span
                key={service}
                className="
                  border
                  border-[#8FA2BD]/20
                  px-4
                  py-2
                  text-xs
                  font-light
                  text-[#C4CDDA]
                "
              >
                {service}
              </span>

            ))}

          </div>

        </div>

      )}


      {/* =====================================================
          SCALE STARTING PRICES
      ===================================================== */}

      {selectedPackage.startingPrices && (

        <div className="mt-10">

          <p className="
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-[#C9A758]
          ">
            Starting From
          </p>

          <div className="mt-5 space-y-3">

            {selectedPackage.startingPrices.map((price) => (

              <p
                key={price}
                className="
                  text-sm
                  font-light
                  text-[#C4CDDA]
                "
              >
                {price}
              </p>

            ))}

          </div>

        </div>

      )}


      {/* =====================================================
          NOTE
      ===================================================== */}

      {selectedPackage.note && (

        <div className="
          mt-12
          border-t
          border-[#8FA2BD]/10
          pt-7
        ">

          <p className="
            text-xs
            font-light
            leading-7
            text-[#8FA2BD]
          ">
            {selectedPackage.note}
          </p>

        </div>

      )}


      {/* =====================================================
          CTA
      ===================================================== */}

      <Link
        to="/contact"
        onClick={() => setSelectedPackage(null)}
        className="
          mt-8
          inline-flex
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
        {selectedPackage.cta || "Talk To RTC"}
      </Link>

    </motion.div>

  </div>

)}

</main>
  );
};


export default Packages;