"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function HomeStory() {
  return (
    <section className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric grid layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Image composition */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <Image
                  src="/images/dental-exam.jpg"
                  alt="Dr. Riyal with a patient"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              {/* Floating accent card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute -bottom-6 -right-4 sm:-right-8 bg-white rounded-xl shadow-xl p-4 sm:p-5 max-w-[200px]"
              >
                <p className="font-heading text-2xl sm:text-3xl font-bold text-primary-800">10+</p>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Years serving Ukrainian Village</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="lg:col-span-7 lg:pl-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="text-gold-500 text-caption font-semibold">Our Story</span>
              <h2 className="mt-3 text-h1 text-primary-900">
                Dentistry with a{" "}
                <span className="text-gold-500 italic font-normal">purpose</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 space-y-4"
            >
              <p className="text-body-lg text-gray-600">
                Miswak Dentistry was born from a simple belief: everyone deserves access to quality dental care.
                Our founder, Dr. Tariq Riyal, grew up watching his parents struggle to find affordable dentistry —
                and he decided to do something about it.
              </p>
              <p className="text-body text-gray-500">
                Today, we{"'"}re a boutique practice that treats every patient like family. From routine cleanings
                to complex implants, we take time to understand your needs, explain every option, and create
                treatment plans that work for your life and budget.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold-400" />
                <span className="text-sm text-gray-600">99%+ Patient Satisfaction</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold-400" />
                <span className="text-sm text-gray-600">Accept All PPO Insurances</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold-400" />
                <span className="text-sm text-gray-600">Latest Digital Technology</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-800 hover:text-gold-500 transition-colors"
              >
                Learn More About Us
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
