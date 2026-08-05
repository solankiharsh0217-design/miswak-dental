"use client";

import { motion } from "framer-motion";
import { Shield, Heart, Award, Clock, Users, Sparkles } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Patient-First Care",
    desc: "Every decision we make starts with one question: what's best for our patients?",
  },
  {
    icon: Shield,
    title: "Honest & Transparent",
    desc: "No surprise bills, no upselling. Just honest dentistry with clear pricing.",
  },
  {
    icon: Sparkles,
    title: "Modern Technology",
    desc: "Digital X-rays, wireless cameras, and Netflix during your cleaning.",
  },
  {
    icon: Clock,
    title: "Your Time Matters",
    desc: "We respect your schedule with efficient appointments and minimal wait times.",
  },
  {
    icon: Users,
    title: "Family Practice",
    desc: "From toddlers to grandparents — we care for every member of your family.",
  },
  {
    icon: Award,
    title: "Award Winning",
    desc: "Voted among Top Dentists in America with over 99% patient satisfaction.",
  },
];

export default function HomeWhyUs() {
  return (
    <section className="py-24 lg:py-32 bg-sage-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <span className="text-gold-500 text-caption font-semibold">Why Miswak</span>
          <h2 className="mt-3 text-h1 text-primary-900">
            Why Patients Choose Us
          </h2>
          <p className="mt-4 text-body-lg text-gray-500">
            We{"'"}re not a multi-practice corporation. We{"'"}re your neighborhood dental office,
            and we{"'"}re dedicated to you and your health.
          </p>
        </motion.div>

        {/* Values grid - asymmetric */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group bg-white rounded-2xl p-6 border border-gray-100 hover:border-gold-200 hover:shadow-lg transition-all duration-300 ${
                i === 0 || i === 3 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-sage-50 group-hover:bg-gold-50 flex items-center justify-center transition-colors duration-300">
                <v.icon className="w-5 h-5 text-gold-500" />
              </div>
              <h3 className="mt-4 font-heading font-semibold text-primary-900">{v.title}</h3>
              <p className="mt-2 text-body text-gray-500">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-body text-gray-400 italic max-w-xl mx-auto">
            &ldquo;We are not a multi-practice corporation. One Practice, One Neighborhood, Dedicated to You.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
