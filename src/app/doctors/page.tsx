"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const doctors = [
  {
    name: "Dr. Tariq Riyal",
    credentials: "D.D.S., M.P.P.",
    title: "Founder & Lead Dentist",
    image: "/images/dr-tarik-riyal.jpg.webp",
    highlights: [
      { icon: GraduationCap, text: "UIC College of Dentistry, Doctorate in Dental Surgery" },
      { icon: Award, text: "Master of Public Policy while practicing full-time" },
      { icon: Heart, text: "President of UIC's AAPHD, bringing free dental care to underserved" },
    ],
    quote: "My goal is simple, I want every patient to feel like they are well taken care of and are in great hands, from the phone call to the treatment to everything in between.",
    fullBio: "Dr. Tariq Riyal is a lifelong Chicagoan with a dedication to serving the communities he grew up in. Growing up to working-class parents, his family did not have the luxury of dental insurance and struggled to find a dentist that could adequately address all of their needs.\n\nDr. Riyal graduated from the acclaimed UIC College of Dentistry with a Doctorate in Dental Surgery. He has carried out his mission of high-quality, affordable dentistry throughout dental school and his career. As a student, he was the president of UIC's American Association of Public Health Dentistry (AAPHD).\n\nDr. Riyal achieved a Master of Public Policy while practicing full-time at his practice. Miswak Dentistry has partnered with several community organizations and schools to help bring free dental care to the underserved.",
    specialties: ["Dental Implants", "Cosmetic Dentistry", "Invisalign", "Oral Surgery"],
  },
  {
    name: "Dr. Thomas Kaminski",
    credentials: "D.M.D.",
    title: "Associate Dentist",
    image: "/images/tom-200.jpg.webp",
    highlights: [
      { icon: GraduationCap, text: "Marquette University, Bachelor's in Science" },
      { icon: Award, text: "Midwestern University College of Dental Medicine, D.M.D." },
      { icon: Heart, text: "General Practice Residency at UChicago Evanston Hospital" },
    ],
    quote: "He believes in giving back to the community and has volunteered his time and dental skills locally and internationally over the years.",
    fullBio: "Dr. Thomas Kaminski was born and raised in Park Ridge, IL. He attended Marquette University and graduated with a Bachelor's in Science and Midwestern University College of Dental Medicine in Downers Grove, IL with a Doctorate in Dental Medicine.\n\nAfter dental school, he completed a General Practice Residency program at the prestigious University of Chicago's Evanston Hospital where he acquired advanced training in all aspects of Dentistry including Oral Surgery, Prosthodontics, Endodontics, and Pediatrics.\n\nWhile working at Evanston Hospital, Dr. Kaminski was awarded multiple service awards for professionalism and quality of care. In his free time, Dr. Kaminski enjoys biking, snowboarding, and being outdoors.",
    specialties: ["Oral Surgery", "Prosthodontics", "Endodontics", "Pediatrics"],
  },
];

const hygienists = [
  {
    name: "Shauna",
    title: "Dental Hygienist",
    image: "/images/miswakdentistry-191.jpg.webp",
    bio: "Shauna graduated from Indiana University Northwest with a degree in dental hygiene and dental assisting in 2013. She joined the Miswak team in January 2014. I've known I wanted to work in the dental field since I was 12 years old! I love everything about my career; meeting new people everyday, developing relationships, and helping my patients maintain a healthy mouth and smile!",
  },
  {
    name: "Briana Polen, RDH",
    title: "Dental Hygienist",
    image: "/images/Briana_Polen.png.webp",
    bio: "Briana graduated from Indiana University Northwest with a Bachelor's degree in Dental Hygiene and joined the Miswak Family May of 2019. You will find that Briana is cheery and always dedicated to providing each and every person with an exceptional experience. There's just something fulfilling about making people feel good about their smiles.",
  },
];

export default function DoctorsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/dental-team.jpg" alt="" fill className="object-cover mix-blend-overlay opacity-15" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-400 text-caption font-semibold"
          >
            Our Team
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-display text-white"
          >
            Meet Your Doctors
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-body-lg text-white/60 max-w-2xl mx-auto"
          >
            Experienced, caring professionals dedicated to your dental health and comfort.
          </motion.p>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {doctors.map((doctor, docIndex) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: docIndex * 0.15 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500"
            >
              <div className="p-6 sm:p-8">
                {/* Header with small image */}
                <div className="flex items-start gap-5">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-sage-100 flex-shrink-0 bg-sage-50">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-h2 text-primary-900">{doctor.name}</h2>
                    <p className="text-gold-500 font-medium text-sm">{doctor.credentials}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{doctor.title}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {doctor.specialties.map((s) => (
                        <span key={s} className="text-[10px] bg-sage-50 text-primary-700 px-2 py-0.5 rounded-full font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-6 grid sm:grid-cols-3 gap-3">
                  {doctor.highlights.map((h) => (
                    <div key={h.text} className="flex items-start gap-2 bg-sage-50/50 rounded-lg p-3">
                      <div className="w-6 h-6 rounded-md bg-gold-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <h.icon className="w-3 h-3 text-gold-500" />
                      </div>
                      <span className="text-xs text-gray-600 leading-snug">{h.text}</span>
                    </div>
                  ))}
                </div>

                {/* Bio */}
                <div className="mt-6 space-y-3">
                  {doctor.fullBio.split("\n\n").map((paragraph, i) => (
                    <p key={i} className="text-body text-gray-600">{paragraph}</p>
                  ))}
                </div>

                {/* Quote */}
                <div className="mt-6 p-4 bg-sage-50 rounded-xl border-l-4 border-gold-400">
                  <p className="text-gray-600 italic text-sm leading-relaxed">
                    &ldquo;{doctor.quote}&rdquo;
                  </p>
                  <p className="text-gold-500 text-xs font-medium mt-2">— {doctor.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Group Photo */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden h-48 sm:h-64"
          >
            <Image src="/images/font-admin-together.jpg.webp" alt="Miswak Dentistry Family" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-4 left-5">
              <p className="text-white font-heading font-semibold">The Miswak Dentistry Family</p>
              <p className="text-white/70 text-xs">Ukrainian Village, Chicago</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hygienists */}
      <section className="py-16 lg:py-20 bg-sage-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="text-gold-500 text-caption font-semibold">Dental Hygienists</span>
            <h2 className="mt-2 text-h2 text-primary-900">Our Hygiene Team</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {hygienists.map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  {h.image && (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-sage-100 flex-shrink-0 bg-sage-50">
                      <Image src={h.image} alt={h.name} fill className="object-cover" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900">{h.name}</h3>
                    <p className="text-gold-500 text-xs font-medium">{h.title}</p>
                  </div>
                </div>
                <p className="mt-4 text-body text-gray-600">{h.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Assistants & Admin Teams */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Admin Team */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6 items-center"
          >
            <div className="relative h-40 sm:h-48 rounded-2xl overflow-hidden">
              <Image src="/images/font-admin-together.jpg.webp" alt="Admin team" fill className="object-cover" />
            </div>
            <div>
              <span className="text-gold-500 text-caption font-semibold">Administration</span>
              <h2 className="mt-2 text-h2 text-primary-900">The Admin Team</h2>
              <p className="mt-3 text-body text-gray-600">
                We take care of you on the phone and answer any questions. We verify your insurance, fight to get treatment covered, and make sure you have a clear treatment plan with payment options.
              </p>
              <p className="mt-2 text-xs text-gray-400 italic">Left to Right: Mikie, Ivette, Ari, Jackie</p>
            </div>
          </motion.div>

          {/* Dental Assistants */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid sm:grid-cols-2 gap-6 items-center"
          >
            <div className="order-2 sm:order-1">
              <span className="text-gold-500 text-caption font-semibold">Clinical Support</span>
              <h2 className="mt-2 text-h2 text-primary-900">Dental Assistants</h2>
              <p className="mt-3 text-body text-gray-600">
                We take care of you during treatments, make sure you are comfortable, take your radiographs and impressions, and ensure the doctors have everything they need.
              </p>
              <p className="mt-2 text-xs text-gray-400 italic">Left to Right: Nina, Crystal, Crissy</p>
            </div>
            <div className="order-1 sm:order-2 relative h-40 sm:h-48 rounded-2xl overflow-hidden">
              <Image src="/images/assistants-together.jpg.webp" alt="Dental assistants" fill className="object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-h1 text-white">Ready to Meet Our Team?</h2>
          <p className="mt-3 text-white/60 text-body-lg">
            Schedule an appointment and experience personalized, expert dental care.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
