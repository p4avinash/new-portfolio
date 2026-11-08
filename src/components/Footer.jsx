import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaHeart,
  FaCalendarCheck,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { links } from "../data";
import BotanicalWrapper from "./botanical/BotanicalWrapper";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-[#F3EFE6] text-[#1A2920] border-t border-[#E4DFD3] pt-16 pb-12 relative overflow-hidden"
    >
      <div className="align-element relative z-20 space-y-10">
        {/* Contact Banner Card Wrapped in Living Botanical Flora */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <BotanicalWrapper variant="card-embrace" density="lush" blossomColor="coral" wrapBorder={false}>
            <div className="bg-white p-8 sm:p-10 rounded-2xl grid lg:grid-cols-12 gap-8 items-center border border-[#E4DFD3] shadow-card">
              <div className="lg:col-span-7 space-y-3.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2D5A43] bg-[#2D5A43]/10 px-3.5 py-1.5 rounded-full border border-[#2D5A43]/20 inline-block shadow-subtle">
                  Get In Touch
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-[#1A2920] tracking-tight">
                  Let&apos;s build something useful.
                </h3>
                <p className="text-[#455A4E] text-sm sm:text-base leading-relaxed max-w-xl">
                  I&apos;m open to senior frontend engineering roles, full-stack React/TypeScript opportunities, and complex web architecture challenges. Feel free to reach out directly!
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 sm:pl-4">
                <motion.a
                  href="mailto:p4avinashkumar@gmail.com"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center gap-3 bg-[#FAF9F5] hover:bg-[#EBE7DC] text-[#1A2920] border border-[#E4DFD3] font-medium px-5 py-3 rounded-xl text-sm sm:text-base transition-colors duration-150 shadow-subtle justify-center sm:justify-start focus-ring"
                >
                  <FaEnvelope className="text-[#2D5A43] h-4 w-4" />
                  <span>p4avinashkumar@gmail.com</span>
                </motion.a>

                <div className="grid grid-cols-2 gap-2.5">
                  <motion.a
                    href="tel:+919973516916"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="flex items-center justify-center gap-2 bg-[#FAF9F5] hover:bg-[#EBE7DC] border border-[#E4DFD3] text-[#1A2920] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors focus-ring"
                  >
                    <FaPhoneAlt className="text-[#2D5A43] h-3.5 w-3.5" />
                    <span>+91 99735 16916</span>
                  </motion.a>

                  <div className="flex items-center justify-center gap-2 bg-[#FAF9F5] border border-[#E4DFD3] text-[#1A2920] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium">
                    <FaMapMarkerAlt className="text-[#2D5A43] h-3.5 w-3.5" />
                    <span>Bihar, India</span>
                  </div>
                </div>

                {/* Direct Cal.com Meeting Booking Button (Opens in New Tab) */}
                <motion.a
                  href="https://cal.com/p4avinash/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 border focus-ring bg-[#2D5A43] hover:bg-[#1F4231] text-white shadow-subtle hover:shadow"
                >
                  <FaCalendarCheck className="h-4 w-4" />
                  <span>Schedule 30-Min Call on Calendar</span>
                  <FaExternalLinkAlt className="h-3 w-3 ml-0.5 opacity-90" />
                </motion.a>
              </div>
            </div>
          </BotanicalWrapper>
        </motion.div>

        {/* Footer Bottom Links & Copyright */}
        <div className="pt-8 border-t border-[#E4DFD3] flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#455A4E]">
          {/* Brand */}
          <div className="space-y-1 text-center md:text-left">
            <a
              href="#home"
              className="text-lg font-bold text-[#1A2920] group inline-flex items-center gap-1 focus-ring rounded-sm"
            >
              <span>Avinash</span>
              <span className="text-[#2D5A43] font-mono">.dev</span>
            </a>
            <p className="text-xs text-[#455A4E]">
              Frontend Engineer · React, TypeScript & Next.js
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="capitalize text-xs font-medium text-[#455A4E] hover:text-[#2D5A43] transition-colors focus-ring rounded-sm"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center text-xs text-[#7A9184] border-t border-[#E4DFD3] pt-6 flex items-center justify-center gap-1.5">
          <span>© {new Date().getFullYear()} Avinash Kumar. Built with</span>
          <FaHeart className="text-[#E8838B] h-3.5 w-3.5 inline-block heart-spin" />
          <span>by Avinash Kumar</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
