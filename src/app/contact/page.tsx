"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Calendar, CreditCard, FileText } from "lucide-react";
import Link from "next/link";
import MapEmbed from "@/components/MapEmbed";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-400 text-caption font-semibold"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-display text-white"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-body-lg text-white/60 max-w-2xl mx-auto"
          >
            We look forward to hearing from you. Fill out the form or call us directly.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info - Editorial style */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-h2 text-primary-900">Visit Our Office</h2>
                <p className="mt-3 text-body text-gray-500">
                  We{"'"}re conveniently located in Ukrainian Village. Street parking is available on Western Ave.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900 text-sm">Location</h3>
                    <p className="text-body text-gray-600 mt-0.5">852 N. Western Ave<br />Chicago, IL 60622</p>
                    <a href="https://maps.google.com/?q=852+N+Western+Ave+Chicago+IL+60622" target="_blank" rel="noopener noreferrer" className="text-gold-500 text-xs font-semibold hover:underline mt-1 inline-block">
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900 text-sm">Phone</h3>
                    <a href="tel:7736610330" className="text-body text-gray-600 hover:text-primary-800 mt-0.5 block">(773) 661-0330</a>
                    <p className="text-xs text-gray-400 mt-0.5">Fax: (773) 697-3626</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900 text-sm">Hours</h3>
                    <div className="text-body text-gray-600 mt-1 space-y-0.5">
                      <p className="flex justify-between gap-6"><span>Mon – Thu</span><span className="font-medium">9am – 6pm</span></p>
                      <p className="flex justify-between gap-6"><span>Friday</span><span className="font-medium">9am – 2pm</span></p>
                      <p className="flex justify-between gap-6"><span>Saturday</span><span className="font-medium">10am – 2pm</span></p>
                      <p className="flex justify-between gap-6"><span>Sunday</span><span className="text-gray-400">Closed</span></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick links */}
              <div className="pt-6 border-t border-gray-100 space-y-3">
                <a href="https://app.modento.io/miswakdentistry" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-600 hover:text-gold-500 transition-colors">
                  <FileText className="w-4 h-4" />
                  New Patient Registration Forms
                </a>
                <a href="https://heartlandpaymentservices.net/webpayments/Bolletta/search" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-600 hover:text-gold-500 transition-colors">
                  <CreditCard className="w-4 h-4" />
                  Make a Payment Online
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <Send className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-h2 text-green-800">Thank You!</h3>
                  <p className="mt-2 text-green-700 text-body">We&apos;ve received your request and will contact you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                  <h3 className="font-heading text-xl font-bold text-primary-900 mb-6">Request An Appointment</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">Full Name *</label>
                      <input type="text" id="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all text-body" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">Email *</label>
                      <input type="email" id="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all text-body" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">Phone</label>
                      <input type="tel" id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all text-body" placeholder="(773) 555-0123" />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">Service</label>
                      <select id="service" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all text-body bg-white">
                        <option value="">Select a service</option>
                        <option value="cleaning">Cleaning & Exam</option>
                        <option value="implants">Dental Implants</option>
                        <option value="whitening">Teeth Whitening</option>
                        <option value="veneers">Porcelain Veneers</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">Message *</label>
                      <textarea id="message" rows={4} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all resize-none text-body" placeholder="Tell us what you need..." />
                    </div>
                  </div>
                  <button type="submit" className="mt-6 w-full sm:w-auto group inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25">
                    <Send className="w-4 h-4" />
                    Request Appointment
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-gold-500 text-caption font-semibold">Find Us</span>
            <h2 className="mt-2 text-h2 text-primary-900">Our Location</h2>
            <p className="mt-3 text-body text-gray-500 max-w-md mx-auto">
              Conveniently located in Ukrainian Village. Street parking available on Western Ave.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-lg border border-gray-100"
          >
            <MapEmbed height="h-80 lg:h-96" />
          </motion.div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://maps.google.com/?q=852+N+Western+Ave+Chicago+IL+60622"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-800 hover:text-gold-500 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Get Directions on Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
