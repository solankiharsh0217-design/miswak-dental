"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const testimonials = [
  {
    name: "Dan C.",
    text: "Best dentist experience I've ever had. Everyone here was very friendly and helpful. I was shocked to learn about the annual membership program which included 2 X-rays, 2 cleanings, and 50% off most work. During my cleaning, I got to watch one of my favorite shows on Netflix.",
    highlight: "Best dentist experience I've ever had",
  },
  {
    name: "Maria S.",
    text: "Dr. Riyal got skills. He numbed me real good without me even feeling it. And I hate getting shots. The hygienist, Shauna, cleaned the heck out of my teeth. I feel ten pounds lighter and look forward to my next appointment.",
    highlight: "Dr. Riyal got skills",
  },
  {
    name: "Torre' B.",
    text: "Dr. Riyal is incredible. He's uber friendly, takes time to explain everything he's doing, and answers all my questions. I've since moved back to Chicago and I'm no longer in the area, but I still come to his office.",
    highlight: "Dr. Riyal is incredible",
  },
];

export default function HomeTestimonials() {
  return (
    <section className="py-24 lg:py-32 bg-sage-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-gold-500 text-caption font-semibold">Patient Reviews</span>
            <h2 className="mt-3 text-h1 text-primary-900">What They Say</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <span className="text-sm text-gray-500">5.0 (19 reviews)</span>
            </div>
            <Link
              href="/testimonials"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-800 hover:text-gold-500 transition-colors flex-shrink-0"
            >
              Read All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Testimonials - editorial layout */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Featured testimonial */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 bg-primary-900 rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="text-white/90 text-lg leading-relaxed italic">
                &ldquo;{testimonials[0].text}&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-white font-heading font-semibold">{testimonials[0].name}</p>
              <p className="text-white/50 text-xs mt-0.5">Verified Patient</p>
            </div>
          </motion.div>

          {/* Other testimonials */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {testimonials.slice(1).map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-body text-gray-600 flex-1">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 font-heading font-semibold text-primary-900 text-sm">— {t.name}</p>
              </motion.div>
            ))}

            {/* CTA card inside testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="bg-gold-50 rounded-2xl p-6 border border-gold-100 flex flex-col justify-center items-start"
            >
              <p className="text-h3 text-primary-900">Share Your Experience</p>
              <p className="mt-2 text-body text-gray-500">We{"'"}d love to hear about your visit.</p>
              <Link
                href="/testimonials"
                className="mt-4 text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors"
              >
                Read All Reviews →
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
