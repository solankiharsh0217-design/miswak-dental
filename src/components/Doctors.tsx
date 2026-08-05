"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Heart } from "lucide-react";
import Image from "next/image";

const doctors = [
  {
    name: "Dr. Tariq Riyal",
    credentials: "D.D.S., M.P.P.",
    title: "Founder & Lead Dentist",
    image: "/images/dr-riyal.jpg",
    highlights: [
      { icon: GraduationCap, text: "UIC College of Dentistry, Doctorate in Dental Surgery" },
      { icon: Award, text: "Master of Public Policy while practicing full-time" },
      { icon: Heart, text: "President of UIC's AAPHD, bringing free dental care to underserved" },
    ],
    quote: "My goal is simple, I want every patient to feel like they are well taken care of and are in great hands, from the phone call to the treatment to everything in between.",
    bio: "A lifelong Chicagoan dedicated to serving the communities he grew up in. His childhood experience without dental insurance led him to provide high-quality, affordable dentistry to anyone who needs it.",
  },
  {
    name: "Dr. Thomas Kaminski",
    credentials: "D.M.D.",
    title: "Associate Dentist",
    image: "/images/dr-kaminski.jpg",
    highlights: [
      { icon: GraduationCap, text: "Marquette University, Bachelor's in Science" },
      { icon: Award, text: "Midwestern University College of Dental Medicine, D.M.D." },
      { icon: Heart, text: "General Practice Residency at UChicago Evanston Hospital" },
    ],
    quote: "He believes in giving back to the community and has volunteered his time and dental skills locally and internationally.",
    bio: "Born and raised in Park Ridge, IL. After dental school, he completed a prestigious General Practice Residency covering Emergency Room call for 4 hospitals, gaining extensive trauma experience.",
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-900">
            Meet Your Award-Winning Doctors
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Experienced, caring professionals dedicated to your dental health and comfort.
          </p>
        </motion.div>

        {/* Doctor Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {doctors.map((doctor, docIndex) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: docIndex * 0.15 }}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-500"
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start gap-5">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image
                      src={docIndex === 0 ? "/images/dentist-patient.jpg" : "/images/dental-assistant.jpg"}
                      alt={doctor.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-primary-900">
                      {doctor.name}
                    </h3>
                    <p className="text-gold-500 font-medium text-sm">{doctor.credentials}</p>
                    <p className="text-gray-500 text-sm mt-0.5">{doctor.title}</p>
                  </div>
                </div>

                {/* Bio */}
                <p className="mt-5 text-gray-600 leading-relaxed">{doctor.bio}</p>

                {/* Highlights */}
                <div className="mt-5 space-y-3">
                  {doctor.highlights.map((h) => (
                    <div key={h.text} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gold-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <h.icon className="w-4 h-4 text-gold-500" />
                      </div>
                      <span className="text-sm text-gray-600">{h.text}</span>
                    </div>
                  ))}
                </div>

                {/* Quote */}
                <div className="mt-6 p-4 bg-sage-50 rounded-xl border-l-4 border-gold-400">
                  <p className="text-gray-600 text-sm italic leading-relaxed">
                    &ldquo;{doctor.quote}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
