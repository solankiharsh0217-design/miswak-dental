"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import MapEmbed from "@/components/MapEmbed";

export default function HomeCTA() {
  return (
    <section className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Card */}
        <div className="relative rounded-3xl overflow-hidden mb-16">
          {/* Background */}
          <div className="absolute inset-0">
            <Image src="/images/dental-chair.jpg" alt="Modern dental office" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/90 to-primary-900/70" />
          </div>

          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 px-8 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-gold-400 text-caption font-semibold"
                >
                  Get Started Today
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="mt-3 text-h1 text-white leading-[1.05]"
                >
                  Ready to Transform Your Smile?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="mt-4 text-body-lg text-white/60 max-w-md"
                >
                  Schedule your appointment today and experience boutique,
                  personalized dental care in the heart of Ukrainian Village.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="lg:pl-8"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
                  <h3 className="font-heading text-white text-lg font-semibold">New Patient?</h3>
                  <p className="mt-2 text-white/60 text-sm">Fill out your forms online before your first visit to save time.</p>
                  <div className="mt-6 flex flex-col gap-3">
                    <Link href="/contact" className="group inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-white px-6 py-3.5 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/25 text-sm">
                      Request Appointment
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    <a href="tel:7736610330" className="inline-flex items-center justify-center gap-2 text-white/80 hover:text-white px-6 py-3.5 rounded-full font-medium transition-all duration-300 border border-white/20 hover:border-white/40 text-sm">
                      <Phone className="w-4 h-4" />
                      (773) 661-0330
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-gold-500 text-caption font-semibold">Visit Us</span>
          <h2 className="mt-2 text-h2 text-primary-900">Conveniently Located in Ukrainian Village</h2>
          <p className="mt-3 text-body text-gray-500 max-w-md mx-auto">
            Street parking available. We&apos;re easily accessible via the Western Ave bus and the Damen L station.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-lg border border-gray-100"
        >
          <MapEmbed height="h-64 sm:h-80" />
        </motion.div>
        <div className="mt-6 text-center">
          <a
            href="https://maps.google.com/?q=852+N+Western+Ave+Chicago+IL+60622"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-800 hover:text-gold-500 transition-colors"
          >
            Get Directions on Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}
