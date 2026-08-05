"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Smile, Shield, Sparkles, Heart, Eye, Zap, Crown, CircleDot,
  Scissors, Stethoscope, Activity, ScanLine, Wrench, Bone, CheckCircle, ArrowRight, Clock, DollarSign, Users
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ServicesModal from "@/components/ServicesModal";

const services = [
  {
    icon: CircleDot,
    title: "Dental Implants",
    desc: "The longest-lasting tooth replacement available today.",
    image: "/images/dental-surgery.jpg",
    fullDesc: "Dental implants are the gold standard for replacing missing teeth. A small titanium post is surgically placed into the jawbone, acting as an artificial tooth root. Once fused with the bone, a custom crown is attached for a natural-looking, permanent solution. Unlike dentures, implants don't slip or shift, and they help preserve jawbone health by stimulating bone growth.",
    benefits: ["Permanent tooth replacement", "Looks and feels like natural teeth", "Preserves jawbone health", "No adhesives needed", "Can last a lifetime", "Eat all foods comfortably"],
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    desc: "Brighten your smile with professional treatments.",
    image: "/images/dental-hygiene.jpg",
    fullDesc: "Professional teeth whitening at Miswak Dentistry delivers dramatic results in a single visit. Our in-office treatment uses advanced bleaching agents that are far more effective than over-the-counter products. Achieve a smile that's up to 8 shades lighter while our team ensures your comfort and protects your gums throughout the process.",
    benefits: ["Up to 8 shades whiter in one visit", "Safe, professional-grade materials", "Gum protection during treatment", "Long-lasting results", "Customized treatment plan", "Minimal sensitivity"],
  },
  {
    icon: Crown,
    title: "Crowns & Bridgework",
    desc: "Replace lost tooth structure and missing teeth.",
    image: "/images/dental-procedure.jpg",
    fullDesc: "Dental crowns are custom-made caps that cover damaged or weakened teeth, restoring their shape, size, strength, and appearance. Bridges replace one or more missing teeth by anchoring artificial teeth to adjacent natural teeth or implants. Both are crafted from high-quality materials to match your natural smile perfectly.",
    benefits: ["Restores tooth shape and function", "Natural-looking materials", "Protects damaged teeth", "Fills gaps from missing teeth", "Custom-matched to your smile", "Durable, long-lasting solution"],
  },
  {
    icon: Smile,
    title: "Porcelain Veneers",
    desc: "Reshape and perfect your teeth for a stunning smile.",
    image: "/images/dentist-checkup.jpg",
    fullDesc: "Porcelain veneers are ultra-thin shells of ceramic that are bonded to the front of teeth to improve their appearance. They can correct discoloration, chips, gaps, and misalignment for a complete smile transformation. Each veneer is custom-crafted to match the natural translucency and color of healthy teeth.",
    benefits: ["Corrects chips and discoloration", "Closes gaps between teeth", "Reshapes uneven teeth", "Natural porcelain appearance", "Stain-resistant material", "Minimally invasive procedure"],
  },
  {
    icon: Shield,
    title: "Bonding",
    desc: "Quick, effective repair for small chips and cracks.",
    image: "/images/dental-exam.jpg",
    fullDesc: "Dental bonding is a conservative, cost-effective treatment for minor cosmetic imperfections. Using a tooth-colored composite resin, we can repair small chips, cracks, gaps, and discoloration in a single visit. The material is sculpted and polished to blend seamlessly with your natural teeth.",
    benefits: ["Single-visit treatment", "No anesthesia usually needed", "Affordable cosmetic fix", "Matches natural tooth color", "Minimally invasive", "Immediate results"],
  },
  {
    icon: Heart,
    title: "Periodontal Therapy",
    desc: "Prevent tooth loss with gum disease treatment.",
    image: "/images/dental-assistant.jpg",
    fullDesc: "Gum (periodontal) disease is a leading cause of tooth loss in adults. Our comprehensive periodontal therapy includes deep cleaning (scaling and root planing), antibiotic therapy, and ongoing maintenance to restore gum health. Early intervention can reverse gingivitis and halt the progression of more serious disease.",
    benefits: ["Prevents tooth loss", "Reduces gum inflammation", "Eliminates deep bacteria", "Freshens breath", "Improves overall health", "Non-surgical options available"],
  },
  {
    icon: ScanLine,
    title: "Oral Cancer Screenings",
    desc: "Early detection saves lives with regular screenings.",
    image: "/images/dental-xray.jpg",
    fullDesc: "Oral cancer screenings are a vital part of your regular dental exam. Using visual inspection and advanced screening technology, we check for abnormal tissue in the mouth, throat, and surrounding areas. When detected early, oral cancer has an 80-90% survival rate, making regular screenings essential for all patients.",
    benefits: ["Quick, painless examination", "Early detection saves lives", "Advanced screening technology", "Included in regular exams", "Checks all oral tissues", "Peace of mind"],
  },
  {
    icon: Zap,
    title: "Root Canal Treatment",
    desc: "Save infected teeth and eliminate pain.",
    image: "/images/dental-chair.jpg",
    fullDesc: "Root canal treatment saves teeth that are severely infected or decayed. By removing the infected nerve tissue, cleaning the interior canal, and sealing it, we can preserve your natural tooth and eliminate pain. Modern techniques make root canals comfortable and efficient, often completed in just one or two visits.",
    benefits: ["Saves natural tooth", "Eliminates infection and pain", "Prevents spread of decay", "Modern, comfortable technique", "Single-visit often possible", "Preserves jawbone structure"],
  },
  {
    icon: Activity,
    title: "TMJ/TMD Treatment",
    desc: "Relieve chronic jaw pain and dysfunction.",
    image: "/images/dentist-patient.jpg",
    fullDesc: "TMJ disorders cause pain in the jaw joint and surrounding muscles, often leading to headaches, difficulty chewing, and jaw clicking. Our TMJ treatment includes bite analysis, custom oral appliances, and targeted therapy to relieve pain and restore proper jaw function.",
    benefits: ["Relieves jaw pain and headaches", "Reduces jaw clicking", "Improves chewing function", "Custom oral appliance therapy", "Non-invasive treatment options", "Addresses teeth grinding"],
  },
  {
    icon: Wrench,
    title: "Tooth Extractions",
    desc: "Safe, comfortable removal when necessary.",
    image: "/images/dental-team.jpg",
    fullDesc: "While we always aim to save natural teeth, extraction is sometimes necessary due to severe decay, infection, or crowding. Our team ensures your comfort with effective anesthesia and gentle technique. We also provide aftercare instructions and discuss replacement options like implants or bridges.",
    benefits: ["Comfortable with local anesthesia", "Gentle technique", "Complete aftercare support", "Replacement options discussed", "Minimal recovery time", "Prevents spread of infection"],
  },
  {
    icon: Stethoscope,
    title: "Professional Cleanings",
    desc: "Maintain optimal oral health with regular visits.",
    image: "/images/dental-hygiene.jpg",
    fullDesc: "Professional dental cleanings remove plaque and tartar buildup that regular brushing can't reach. Our hygienists gently clean above and below the gum line, polish teeth, and provide personalized oral hygiene tips. Regular cleanings every 6 months help prevent cavities, gum disease, and keep your smile bright.",
    benefits: ["Removes hardened tartar", "Prevents cavities and gum disease", "Brightens smile", "Freshens breath", "Personalized hygiene tips", "Early problem detection"],
  },
  {
    icon: Bone,
    title: "Removable Dentures",
    desc: "Restore your smile with custom-fitted dentures.",
    image: "/images/dental-tablet.jpg",
    fullDesc: "Modern dentures are more comfortable and natural-looking than ever. We offer full and partial dentures custom-designed to fit your mouth precisely. Using high-quality materials, we create dentures that restore your ability to eat, speak, and smile confidently.",
    benefits: ["Custom-fit for comfort", "Natural appearance", "Restores full function", "Cost-effective solution", "Easy to clean and maintain", "Adjustable over time"],
  },
  {
    icon: Eye,
    title: "Sealants",
    desc: "Protect children's teeth from decay.",
    image: "/images/dentist-scrub.jpg",
    fullDesc: "Dental sealants are thin, protective coatings applied to the chewing surfaces of back teeth (molars) where decay most often occurs. They create a barrier that keeps food and bacteria out of deep grooves. Sealants are a quick, painless, and highly effective way to prevent cavities in children and teens.",
    benefits: ["Prevents up to 80% of cavities", "Quick, painless application", "No drilling required", "Long-lasting protection", "Ideal for children and teens", "Cost-effective prevention"],
  },
  {
    icon: Scissors,
    title: "Fillings",
    desc: "Restore damaged teeth with natural-looking fillings.",
    image: "/images/dental-procedure.jpg",
    fullDesc: "We use modern composite resin fillings that match the natural color of your teeth. After removing decay, the tooth-colored material is applied, shaped, and hardened with a special light. The result is a strong, natural-looking restoration that blends seamlessly with your smile.",
    benefits: ["Tooth-colored, natural look", "BPA-free composite material", "Preserves more tooth structure", "Single-visit treatment", "Strengthens damaged teeth", "Mercury-free material"],
  },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/dental-procedure.jpg" alt="" fill className="object-cover mix-blend-overlay opacity-20" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-10 bg-gold-400" />
            <span className="text-gold-400 text-caption font-semibold">What We Offer</span>
            <div className="h-px w-10 bg-gold-400" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-display text-white"
          >
            Our Dental Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-body-lg text-white/60 max-w-2xl mx-auto"
          >
            From preventive care to advanced restorative treatments, we provide comprehensive dental services for the whole family.
          </motion.p>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-400" />
              <span className="text-white/70 text-sm">Same-Day Appointments</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-gold-400" />
              <span className="text-white/70 text-sm">All PPO Insurances Accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gold-400" />
              <span className="text-white/70 text-sm">Family-Friendly Care</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-gold-500 text-caption font-semibold">Complete Care</span>
            <h2 className="mt-3 text-h1 text-primary-900">Everything You Need in One Place</h2>
            <p className="mt-4 text-body text-gray-500">
              Most dental concerns can be resolved in a single appointment. We use the latest technology to make your visit comfortable and efficient.
            </p>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service, index) => (
              <motion.button
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                onClick={() => setSelectedService(index)}
                className="group text-left bg-white rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <service.icon className="w-4 h-4 text-primary-600" />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-heading font-bold text-white text-base drop-shadow-sm">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-500 line-clamp-2">{service.desc}</p>
                  <span className="mt-2 inline-block text-xs font-semibold text-gold-500 uppercase tracking-wider group-hover:underline">
                    Learn More
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Miswak for Services */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-500 text-caption font-semibold">The Miswak Difference</span>
              <h2 className="mt-3 text-h1 text-primary-900">Why Patients Trust Us</h2>
              <p className="mt-6 text-body text-gray-600">
                We believe dental visits should be comfortable, transparent, and even enjoyable.
                That&apos;s why we invest in technology and training to make every appointment better than the last.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: CheckCircle, text: "Most treatments completed in a single visit" },
                  { icon: CheckCircle, text: "Digital X-rays with 90% less radiation" },
                  { icon: CheckCircle, text: "Netflix during your cleaning" },
                  { icon: CheckCircle, text: "Wireless cavity detection cameras" },
                  { icon: CheckCircle, text: "Transparent pricing with no surprise bills" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-gold-500 flex-shrink-0" />
                    <span className="text-body text-gray-600">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image src="/images/dental-team.jpg" alt="Modern dental technology" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <p className="font-heading text-xl font-bold text-primary-800">99%+</p>
                <p className="text-xs text-gray-500">Patient Satisfaction</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Insurance & Payment */}
      <section className="py-16 bg-sage-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-500 text-caption font-semibold">Insurance & Payment</span>
            <h2 className="mt-3 text-h2 text-primary-900">No Insurance? No Problem.</h2>
            <p className="mt-4 text-body text-gray-500 max-w-xl mx-auto">
              We accept all PPO insurance plans and offer an affordable membership program that includes
              2 X-rays, 2 cleanings, and 50% off most work per year.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="group inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300">
                Check Your Coverage
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a href="https://app.modento.io/miswakdentistry" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-800 font-semibold text-sm hover:text-gold-500 transition-colors">
                New Patient Forms →
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Modal */}
      <ServicesModal
        service={selectedService !== null ? services[selectedService] : null}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
