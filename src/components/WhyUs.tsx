"use client";

import { motion } from "framer-motion";
import { Shield, Award, Heart, Cpu, CheckCircle, Users, ThumbsUp, Building } from "lucide-react";
import Image from "next/image";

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

export default function WhyUs() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-900">
              Dedicated to You{"'"}re Your Health
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Miswak Dentistry was founded by Dr. Tariq Riyal with a dedication to providing
              quality dentistry to his community. Our boutique, individualized approach means
              we get to know every patient and tailor treatments to your specific needs, desires,
              and goals.
            </p>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              We are a full-service dental office serving every single member of your family,
              with comprehensive treatment plans that consider both your dental health and
              your budget.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="relative h-40 rounded-2xl overflow-hidden">
                <Image src="/images/dental-team.jpg" alt="Our dental team" fill className="object-cover" />
              </div>
              <div className="relative h-40 rounded-2xl overflow-hidden">
                <Image src="/images/dental-exam.jpg" alt="Modern equipment" fill className="object-cover" />
              </div>
            </div>
          </motion.div>

          {/* Right - reasons grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-100"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center flex-shrink-0">
                  <reason.icon className="w-5 h-5 text-gold-500" />
                </div>
                <span className="text-sm font-medium text-gray-700">{reason.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
