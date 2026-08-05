"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const showSolid = scrolled || !isHome;

  return (
    <div className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      {/* Logo - Absolute Left Edge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute left-4 sm:left-6 lg:left-8 pointer-events-auto"
      >
          <Link
            href="/"
            className={`flex items-center justify-center h-16 w-auto px-5 sm:h-18 sm:px-6 rounded-2xl transition-all duration-500 ${
              showSolid
                ? "bg-white shadow-lg shadow-black/5 border border-gray-100"
                : "bg-white shadow-lg shadow-black/5 border border-gray-100"
            }`}
          >
            <Image
              src="/images/logo.webp"
              alt="Miswak Dentistry"
              width={44}
              height={44}
              className="h-11 sm:h-12 w-auto"
              priority
            />
          </Link>
      </motion.div>

      {/* Center Nav Bar - White Floating Pill */}
      <div className="pointer-events-auto mx-auto w-fit hidden lg:block">
        <div className={`flex items-center gap-0.5 rounded-full px-2 py-2 transition-all duration-500 ${
          showSolid
            ? "bg-white shadow-xl shadow-black/5 border border-gray-100/80"
            : "bg-white shadow-xl shadow-black/5 border border-gray-100/80"
        }`}>
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.04 }}
              >
                <Link
                  href={link.href}
                  className={`relative px-5 py-2.5 rounded-full text-[13px] font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "text-primary-800 bg-sage-100"
                      : "text-gray-600 hover:text-primary-800 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA Group - Right side, closer to nav bar */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute right-4 sm:right-6 lg:right-8 -top-1 pointer-events-auto flex items-center gap-2"
      >
          <a
            href="tel:7736610330"
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-primary-800 bg-white/90 hover:bg-white px-3 py-1.5 rounded-full shadow-sm transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            (773) 661-0330
          </a>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 bg-gold-500 hover:bg-gold-600 text-white shadow-md shadow-gold-500/20 hover:shadow-lg hover:shadow-gold-500/30"
          >
            Book Now
          </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2.5 rounded-xl transition-colors ${
            showSolid ? "text-gray-700 bg-white shadow-md shadow-black/5" : "text-white bg-white/10 backdrop-blur-md border border-white/20"
          }`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 pointer-events-auto max-w-sm ml-auto mr-0"
          >
            <div className="bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 space-y-1">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        className={`block font-medium py-2.5 px-4 rounded-xl transition-colors text-sm ${
                          isActive
                            ? "text-primary-800 bg-sage-50"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
              <div className="px-5 py-4 border-t border-gray-100 bg-gray-50/50">
                <Link
                  href="/contact"
                  className="block text-center bg-primary-800 hover:bg-primary-700 text-white px-5 py-3 rounded-full font-semibold transition-colors text-sm"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
