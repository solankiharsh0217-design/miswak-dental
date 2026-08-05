"use client";

import { motion } from "framer-motion";
import { Shield, Award, Heart, Cpu, CheckCircle, Users, ThumbsUp, Building, Leaf, Sparkles, Brain, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const reasons = [
  { icon: Award, text: "Voted among Top Dentists in America" },
  { icon: ThumbsUp, text: "Over 99% Patient Satisfaction" },
  { icon: Shield, text: "Honest and Straightforward" },
  { icon: CheckCircle, text: "Treat simple to the most complex" },
  { icon: Heart, text: "Caring, Comforting, Highly-Skilled" },
  { icon: Cpu, text: "Latest Digital Technology" },
  { icon: Users, text: "Accept all PPO Insurances" },
  { icon: Building, text: "One Practice, One Neighborhood" },
];

const miswakBenefits = [
  { icon: Sparkles, text: "Strengthens gums & prevents tooth decay" },
  { icon: Heart, text: "Eliminates toothaches & halts decay" },
  { icon: Leaf, text: "Creates fragrance & eliminates bad breath" },
  { icon: Eye, text: "Improves sense of taste, makes teeth glow" },
  { icon: Brain, text: "Sharpens memory & cures headaches" },
  { icon: Sparkles, text: "Strengthens eyesight & assists digestion" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-24 sm:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/dental-exam.jpg" alt="" fill className="object-cover mix-blend-overlay opacity-10" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-gold-400 text-caption font-semibold"
            >
              About Us
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-3 text-display text-white"
            >
              Our Story
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-body-lg text-white/60 max-w-xl"
            >
              Founded on principles of integrity, honesty, and quality care — serving Ukrainian Village and beyond since day one.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section - Editorial */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="relative">
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <Image src="/images/dentist-patient.jpg" alt="Dr. Riyal with patient" fill className="object-cover" />
                </div>
                {/* Quote overlay */}
                <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl shadow-xl p-5 border border-gray-100">
                  <p className="text-sm text-gray-600 italic leading-relaxed">
                    &ldquo;My goal is simple &mdash; every patient should feel like they&apos;re in great hands, from the phone call to the treatment.&rdquo;
                  </p>
                  <p className="mt-2 text-gold-500 text-xs font-semibold">— Dr. Tariq Riyal, DDS, MPP</p>
                </div>
              </div>
            </motion.div>

            {/* Right: Story content */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <span className="text-gold-500 text-caption font-semibold">How It Started</span>
                <h2 className="mt-3 text-h1 text-primary-900">
                  From Personal Struggle to{" "}
                  <span className="text-gold-500 italic font-normal">Community Care</span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-6 space-y-5"
              >
                <p className="text-body-lg text-gray-600">
                  Dr. Tariq Riyal grew up in a working-class family that didn{"'"}t have dental insurance.
                  He watched his parents struggle to find a dentist who could address all their needs affordably.
                  That experience planted a seed — a determination to one day provide high-quality, affordable
                  dentistry to anyone who needs it.
                </p>
                <p className="text-body text-gray-500">
                  After graduating from UIC College of Dentistry, Dr. Riyal didn{"'"}t just open a practice.
                  He built a mission. Miswak Dentistry was founded on the belief that exceptional dental care
                  shouldn{"'"}t be a luxury — it should be accessible to everyone in the community.
                </p>
                <p className="text-body text-gray-500">
                  Today, Miswak Dentistry partners with community organizations and schools to bring free
                  dental care to underserved populations. Dr. Riyal has served on the board of several local
                  community health organizations, and continues to volunteer his time and skills to those who
                  need it most.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values - Horizontal scroll-style grid */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-gold-500 text-caption font-semibold">Our Values</span>
            <h2 className="mt-3 text-h1 text-primary-900">What We Stand For</h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col items-center text-center p-5 rounded-2xl bg-sage-50/50 hover:bg-sage-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <reason.icon className="w-5 h-5 text-gold-500" />
                </div>
                <span className="mt-3 text-xs sm:text-sm font-medium text-gray-700">{reason.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Miswak - Editorial split */}
      <section className="py-24 lg:py-32 bg-sage-50/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <span className="text-gold-500 text-caption font-semibold">Our Namesake</span>
              <h2 className="mt-3 text-h1 text-primary-900">What is Miswak?</h2>
              <p className="mt-6 text-body-lg text-gray-600">
                The Miswak is <strong className="text-primary-800">Nature{"'"}s toothbrush</strong> — a teeth cleaning twig
                from the Salvadora persica tree with centuries of documented medicinal use. Research shows
                it{"'"}s at least as effective as modern toothpaste.
              </p>
              <p className="mt-4 text-body text-gray-500">
                It represents our philosophy: effective, natural care that puts your health first.
                The miswak embodies the balance between traditional wisdom and modern dentistry that
                defines our practice.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {miswakBenefits.map((benefit) => (
                  <div key={benefit.text} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-3.5 h-3.5 text-gold-500" />
                    </div>
                    <span className="text-xs text-gray-600">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="relative bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold-100/50 rounded-full blur-2xl" />
                <div className="relative text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center mb-6">
                    <Leaf className="w-9 h-9 text-gold-300" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-primary-900">Nature{"'"}s Toothbrush</h3>
                  <p className="mt-3 text-sm text-gray-500 max-w-xs mx-auto">
                    From the Salvadora persica tree — used for centuries across cultures for optimal oral health.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="bg-sage-50 rounded-xl p-3">
                      <p className="font-heading text-xl font-bold text-primary-700">100%</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Natural</p>
                    </div>
                    <div className="bg-sage-50 rounded-xl p-3">
                      <p className="font-heading text-xl font-bold text-primary-700">7+</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Benefits</p>
                    </div>
                    <div className="bg-sage-50 rounded-xl p-3">
                      <p className="font-heading text-xl font-bold text-primary-700">1000+</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Years</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-h1 text-white"
          >
            Experience the Miswak Difference
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-white/60 text-body-lg"
          >
            Join thousands of patients who trust us with their dental health.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30"
            >
              Schedule Your Visit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
