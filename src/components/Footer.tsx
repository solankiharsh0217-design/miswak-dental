"use client";

import { Phone, MapPin, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MapEmbed from "@/components/MapEmbed";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const footerLinks = {
  services: [
    { label: "Dental Implants", href: "/services" },
    { label: "Teeth Whitening", href: "/services" },
    { label: "Invisalign", href: "/services" },
    { label: "Porcelain Veneers", href: "/services" },
    { label: "Crowns & Bridgework", href: "/services" },
    { label: "Root Canal Treatment", href: "/services" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About Us", href: "/about" },
    { label: "Our Doctors", href: "/doctors" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image src="/images/logo.webp" alt="Miswak Dentistry" width={40} height={40} className="h-10 w-auto" />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Full-service boutique dental office serving Ukrainian Village, West Town,
              and Chicago with integrity, honesty, and quality care.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://facebook.com/pages/Miswak-Dentistry/325828564119583"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="tel:7736610330"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-caption font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className="text-white/60 hover:text-gold-400 text-sm transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-caption font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/60 hover:text-gold-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-caption font-semibold text-white mb-4">Contact Us</h3>
            <div className="space-y-4">
              <a href="https://maps.google.com/?q=852+N+Western+Ave+Chicago+IL+60622" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-white/60 hover:text-gold-400 text-sm transition-colors">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>852 N. Western Ave<br />Chicago, IL 60622</span>
              </a>
              <a href="tel:7736610330" className="flex items-center gap-3 text-white/60 hover:text-gold-400 text-sm transition-colors">
                <Phone className="w-5 h-5 flex-shrink-0" />
                (773) 661-0330
              </a>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Mail className="w-5 h-5 flex-shrink-0" />
                info@miswakdentistry.com
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="border-t border-white/10">
        <MapEmbed height="h-48 sm:h-56" className="opacity-90" />
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; 2026 Miswak Dentistry. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Dentist serving Ukrainian Village, West Town and Chicago
          </p>
        </div>
      </div>
    </footer>
  );
}
