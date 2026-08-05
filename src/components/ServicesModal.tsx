"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Calendar, CheckCircle, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  image: string;
  fullDesc: string;
  benefits: string[];
}

interface ServicesModalProps {
  service: Service | null;
  onClose: () => void;
}

export default function ServicesModal({ service, onClose }: ServicesModalProps) {
  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Header Image */}
            <div className="relative h-56 sm:h-64 overflow-hidden rounded-t-3xl">
              <Image src={service.image} alt={service.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center mb-3">
                  <service.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h2 className="text-h2 text-white">{service.title}</h2>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              <p className="text-body text-gray-600">{service.fullDesc}</p>

              {/* Benefits */}
              <div className="mt-6">
                <h3 className="text-h3 text-primary-900 mb-3">Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-body text-gray-600">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="group flex-1 inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3.5 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25"
                >
                  <Calendar className="w-4 h-4" />
                  Book Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href="tel:7736610330"
                  className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-primary-200 hover:border-primary-400 text-primary-700 px-6 py-3.5 rounded-full font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call (773) 661-0330
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
