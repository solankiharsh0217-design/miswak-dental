"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Smile, Shield, Sparkles, Heart, Crown, CircleDot, ArrowRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ServicesModal from "@/components/ServicesModal";

const featuredServices = [
  {
    icon: CircleDot,
    title: "Dental Implants",
    desc: "The longest-lasting tooth replacement available today. Restore your smile permanently with titanium implants that look and feel natural.",
    image: "/images/dental-surgery.jpg",
    fullDesc: "Dental implants are the gold standard for replacing missing teeth. A small titanium post is surgically placed into the jawbone, acting as an artificial tooth root. Once fused with the bone, a custom crown is attached for a natural-looking, permanent solution. Unlike dentures, implants don't slip or shift, and they help preserve jawbone health by stimulating bone growth.",
    benefits: ["Permanent tooth replacement", "Looks and feels like natural teeth", "Preserves jawbone health", "No adhesives needed", "Can last a lifetime", "Eat all foods comfortably"],
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    desc: "Brighten your smile up to 8 shades in a single visit.",
    image: "/images/dental-hygiene.jpg",
    fullDesc: "Professional teeth whitening at Miswak Dentistry delivers dramatic results in a single visit. Our in-office treatment uses advanced bleaching agents that are far more effective than over-the-counter products. Achieve a smile that's up to 8 shades lighter while our team ensures your comfort and protects your gums throughout the process.",
    benefits: ["Up to 8 shades whiter in one visit", "Safe, professional-grade materials", "Gum protection during treatment", "Long-lasting results", "Customized treatment plan", "Minimal sensitivity"],
  },
  {
    icon: Crown,
    title: "Crowns & Bridgework",
    desc: "Replace lost tooth structure with custom-made crowns.",
    image: "/images/dental-procedure.jpg",
    fullDesc: "Dental crowns are custom-made caps that cover damaged or weakened teeth, restoring their shape, size, strength, and appearance. Bridges replace one or more missing teeth by anchoring artificial teeth to adjacent natural teeth or implants. Both are crafted from high-quality materials to match your natural smile perfectly.",
    benefits: ["Restores tooth shape and function", "Natural-looking materials", "Protects damaged teeth", "Fills gaps from missing teeth", "Custom-matched to your smile", "Durable, long-lasting solution"],
  },
  {
    icon: Smile,
    title: "Porcelain Veneers",
    desc: "Transform your smile with ultra-thin ceramic shells bonded to your teeth.",
    image: "/images/dentist-checkup.jpg",
    fullDesc: "Porcelain veneers are ultra-thin shells of ceramic that are bonded to the front of teeth to improve their appearance. They can correct discoloration, chips, gaps, and misalignment for a complete smile transformation. Each veneer is custom-crafted to match the natural translucency and color of healthy teeth.",
    benefits: ["Corrects chips and discoloration", "Closes gaps between teeth", "Reshapes uneven teeth", "Natural porcelain appearance", "Stain-resistant material", "Minimally invasive procedure"],
  },
  {
    icon: Shield,
    title: "Bonding",
    desc: "Quick, effective repair for small chips and cracks in a single visit.",
    image: "/images/dental-exam.jpg",
    fullDesc: "Dental bonding is a conservative, cost-effective treatment for minor cosmetic imperfections. Using a tooth-colored composite resin, we can repair small chips, cracks, gaps, and discoloration in a single visit. The material is sculpted and polished to blend seamlessly with your natural teeth.",
    benefits: ["Single-visit treatment", "No anesthesia usually needed", "Affordable cosmetic fix", "Matches natural tooth color", "Minimally invasive", "Immediate results"],
  },
  {
    icon: Heart,
    title: "Periodontal Therapy",
    desc: "Prevent tooth loss with professional gum disease treatment.",
    image: "/images/dental-assistant.jpg",
    fullDesc: "Gum (periodontal) disease is a leading cause of tooth loss in adults. Our comprehensive periodontal therapy includes deep cleaning (scaling and root planing), antibiotic therapy, and ongoing maintenance to restore gum health. Early intervention can reverse gingivitis and halt the progression of more serious disease.",
    benefits: ["Prevents tooth loss", "Reduces gum inflammation", "Eliminates deep bacteria", "Freshens breath", "Improves overall health", "Non-surgical options available"],
  },
];

export default function HomeServices() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-gold-500 text-caption font-semibold">What We Offer</span>
            <h2 className="mt-3 text-h1 text-primary-900">Our Services</h2>
            <p className="mt-3 text-body text-gray-500 max-w-md">
              Comprehensive dental care for the whole family, from preventive treatments to advanced restorative procedures.
            </p>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-800 hover:text-gold-500 transition-colors flex-shrink-0"
          >
            View All Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Featured service + grid */}
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Featured large card */}
          <motion.button
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={() => setSelectedService(0)}
            className="group relative rounded-2xl overflow-hidden bg-gray-900 min-h-[400px] flex items-end text-left cursor-pointer"
          >
            <div className="absolute inset-0">
              <Image src={featuredServices[0].image} alt={featuredServices[0].title} fill className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>
            <div className="relative z-10 p-8">
              <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4">
                {(() => { const Icon = featuredServices[0].icon; return <Icon className="w-5 h-5 text-gold-400" />; })()}
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">{featuredServices[0].title}</h3>
              <p className="mt-2 text-white/70 text-sm max-w-sm">{featuredServices[0].desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-gold-400 text-sm font-semibold group-hover:text-gold-300 transition-colors">
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.button>

          {/* Other services grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {featuredServices.slice(1).map((service, index) => (
              <motion.button
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.06 }}
                onClick={() => setSelectedService(index + 1)}
                className="group text-left bg-white rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
              >
                <div className="relative h-32 overflow-hidden">
                  <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <service.icon className="w-4 h-4 text-primary-600" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading font-semibold text-primary-900 text-sm">{service.title}</h3>
                  <p className="mt-1 text-xs text-gray-500 line-clamp-2">{service.desc}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Service Modal */}
      <ServicesModal
        service={selectedService !== null ? featuredServices[selectedService] : null}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
