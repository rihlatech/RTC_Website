import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import servicesTower from "../assets/services-tower.jpg";


/* =========================================================
   CONTACT PAGE
========================================================= */

const Contact = () => {

  return (
    <main>

      {/* =====================================================
          CONTACT HERO
      ===================================================== */}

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
        <div className="
          absolute
          inset-0
        ">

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


        {/* Blue Overlay */}
        <div className="
          absolute
          inset-0
          bg-[#071A35]/70
        " />


        {/* Gradient */}
        <div className="
          absolute
          inset-0
          bg-gradient-to-b
          from-[#071A35]/20
          via-[#071A35]/70
          to-[#0B2A52]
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
              Contact RTC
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
              Let's build something that works for you.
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
              Tell us what you're building, what you're trying to improve,
              or where your business or school needs help. We'll discuss
              the right digital solution for you.
            </p>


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


      {/* =====================================================
          CONTACT SECTION
      ===================================================== */}

      <section className="
        bg-[#0B2A52]
        px-6
        py-32
        md:px-10
        md:py-40
        lg:px-14
      ">

        <div className="
          mx-auto
          grid
          max-w-7xl
          gap-16
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-24
        ">


          {/* =================================================
              CONTACT INFORMATION
          ================================================= */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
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
              Get In Touch
            </p>


            <h2 className="
              mt-6
              text-3xl
              font-medium
              leading-tight
              text-[#F2F4F7]
              sm:text-4xl
            ">
              Start a conversation.
            </h2>


            <p className="
              mt-6
              max-w-md
              text-sm
              font-light
              leading-8
              text-[#8FA2BD]
            ">
              Whether you need a website, mobile application, digital
              marketing, cloud services, AI solutions, or a custom system,
              we're ready to hear about it.
            </p>


            {/* Contact Details */}
            <div className="mt-12 space-y-8">


              {/* Phone */}



{/* WhatsApp */}
<div>

  <p className="
    text-[10px]
    font-medium
    uppercase
    tracking-[0.25em]
    text-[#C9A758]
  ">
    WhatsApp
  </p>

  <a
    href="https://wa.me/254119514015"
    target="_blank"
    rel="noopener noreferrer"
    className="
      mt-2
      inline-flex
      items-center
      text-base
      font-light
      text-[#F2F4F7]
      transition-colors
      duration-300
      hover:text-[#C9A758]
    "
  >
    +254 119 514 015
  </a>

</div>


              {/* Email */}
              <div>

                <p className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#C9A758]
                ">
                  Email
                </p>

                <a
                  href="mailto:rihlatechcompany@gmail.com"
                  className="
                    mt-2
                    block
                    break-all
                    text-base
                    font-light
                    text-[#F2F4F7]
                    transition-colors
                    duration-300
                    hover:text-[#C9A758]
                  "
                >
                  rihlatechcompany@gmail.com
                </a>

              </div>


              {/* Availability */}
              <div>

                <p className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#C9A758]
                ">
                  What We Work With
                </p>

                <p className="
                  mt-2
                  text-sm
                  font-light
                  leading-7
                  text-[#8FA2BD]
                ">
                  Businesses · Schools · Startups · Organisations · Individuals
                </p>

              </div>

            </div>

          </motion.div>


          {/* =================================================
              CONTACT FORM
          ================================================= */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              border
              border-[#8FA2BD]/20
              bg-[#071A35]
              p-8
              md:p-10
            "
          >

            <div className="mb-10">

              <p className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.3em]
                text-[#C9A758]
              ">
                Send An Inquiry
              </p>

              <h3 className="
                mt-4
                text-2xl
                font-medium
                text-[#F2F4F7]
              ">
                Tell us about your project.
              </h3>

            </div>


            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="space-y-7"
            >

              {/* Web3Forms Access Key */}

              <input
                type="hidden"
                name="access_key"
                value="YOUR_WEB3FORMS_ACCESS_KEY"
              />


              {/* Name */}
              <div>

                <label className="
                  mb-2
                  block
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#8FA2BD]
                ">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="
                    w-full
                    border
                    border-[#8FA2BD]/20
                    bg-transparent
                    px-4
                    py-4
                    text-sm
                    font-light
                    text-[#F2F4F7]
                    outline-none
                    placeholder:text-[#8FA2BD]/60
                    transition-colors
                    duration-300
                    focus:border-[#C9A758]
                  "
                />

              </div>


              {/* Email */}
              <div>

                <label className="
                  mb-2
                  block
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#8FA2BD]
                ">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="
                    w-full
                    border
                    border-[#8FA2BD]/20
                    bg-transparent
                    px-4
                    py-4
                    text-sm
                    font-light
                    text-[#F2F4F7]
                    outline-none
                    placeholder:text-[#8FA2BD]/60
                    transition-colors
                    duration-300
                    focus:border-[#C9A758]
                  "
                />

              </div>

              {/* Subject */}
<div>

  <label className="
    mb-2
    block
    text-[10px]
    font-medium
    uppercase
    tracking-[0.25em]
    text-[#8FA2BD]
  ">
    Subject
  </label>

  <input
    type="text"
    name="subject"
    required
    placeholder="What would you like to discuss?"
    className="
      w-full
      border
      border-[#8FA2BD]/20
      bg-transparent
      px-4
      py-4
      text-sm
      font-light
      text-[#F2F4F7]
      outline-none
      placeholder:text-[#8FA2BD]/60
      transition-colors
      duration-300
      focus:border-[#C9A758]
    "
  />

</div>

              {/* Message */}
              <div>

                <label className="
                  mb-2
                  block
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#8FA2BD]
                ">
                  Message
                </label>

                <textarea
                  name="message"
                  required
                  rows="6"
                  placeholder="Tell us briefly about what you need..."
                  className="
                    w-full
                    resize-none
                    border
                    border-[#8FA2BD]/20
                    bg-transparent
                    px-4
                    py-4
                    text-sm
                    font-light
                    leading-7
                    text-[#F2F4F7]
                    outline-none
                    placeholder:text-[#8FA2BD]/60
                    transition-colors
                    duration-300
                    focus:border-[#C9A758]
                  "
                />

              </div>


              {/* Submit */}
              <button
                type="submit"
                className="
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
                Send Inquiry
              </button>

            </form>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="
        bg-[#071A35]
        px-6
        py-28
        md:px-10
        md:py-32
        lg:px-14
      ">

        <div className="
          mx-auto
          max-w-4xl
          text-center
        ">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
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
              RTC
            </p>

            <h2 className="
              mt-5
              text-3xl
              font-medium
              text-[#F2F4F7]
              sm:text-4xl
            ">
              Have a project in mind?
            </h2>

            <p className="
              mx-auto
              mt-5
              max-w-xl
              text-sm
              font-light
              leading-8
              text-[#8FA2BD]
            ">
              Let's talk about what you need and find the right way
              forward.
            </p>

          </motion.div>

        </div>

      </section>

    </main>
  );
};


export default Contact;