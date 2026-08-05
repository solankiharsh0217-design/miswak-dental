"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "James S.", text: "i Have Been A Patient At Miswak Dentistry For About 5 Years Or So. It Has Been The Best Decision I've Made To Finally Have A Permanent Dentist. Everyone At The Office Is Professional, Pleasant And Values Your Time. Thanks For Taking Care Of Me On Short Notice Last Week. And They Do A Great Job With Your Teeth." },
  { name: "Alyssa F.", text: "The wait time was a bit long, but to be expected after work hours this time of year. The staff is very knowledgeable, friendly, and accommodating. They have awesome flexibility with scheduling and pricing plans for those who need a little assistance. This is my 3rd visit with Dr. Riyal, and I'll definitely be back." },
  { name: "William N.", text: "One of the best dentist visits I have ever had, the dentist took the time to sit with me and to go through my x-rays in some detail. I felt assured that the treatment I would be recommended was something that we both agreed with. A really great experience." },
  { name: "Dan C.", text: "Best dentist experience I've ever had. Everyone here was very friendly and helpful. I was shocked to learn about the annual membership program which included 2 X-rays, 2 cleanings, and 50% off most work. During my cleaning, I got to watch one of my favorite shows on Netflix. They also displayed my x-rays digitally so I was able to zoom in and see problem areas at different levels of detail." },
  { name: "Maria S.", text: "Dr. Riyal got skills. He numbed me real good without me even feeling it. And I hate getting shots. The assistant showed me the filling after, and it looked realistic. The hygienist, Shauna, cleaned the heck out of my teeth. I feel ten pounds lighter and look forward to my next appointment." },
  { name: "Nikki L.", text: "Miswak dentistry got me an appointment right away when I chipped my tooth, and because it was small and didn't require intervention, they wrote the appointment off as a free consultation! I will surely be using them as my regular dentists from now on!" },
  { name: "Paula P.", text: "I Thought I Already Had The Best Dentist Until I Came To This Clinic. The Best Thing About Them Is That During Your Initial Evaluation, They Will Come Up With A Treatment Plan That Shows You The Whole Process And the Cost It Would Take To Give You That Perfect Smile. People Are So Accommodating From The Receptionist, Dental Assistant, And The Dentist." },
  { name: "Torre' B.", text: "Dr. Riyal is incredible. He's uber friendly, takes time to explain everything he's doing, and answers all my questions. He fitted me for Invisalign in 2013. His office is clean and well kept, the decor is very nice as well. All of the staff is very friendly and I haven't had any trouble setting up appointments. I've since moved back and I'm no longer in the area, but I still come to his office." },
  { name: "Joe W.", text: "Just wanted to say that this/is one of the best referrals a friend ever gave me. Resulting in my being a patient for a number of years now. Dr Riyal is grt and so is his team, well educated on dental care and prevention; almost never do I leave w/o new helpful information about how to preserve the few real teeth that I have via root canels and fillings." },
  { name: "Natasha C.", text: "I have been going to Miswak for almost a decade now. They are the only dentist I'll see in Chicago, and like most I loathe the dentist. They have moved to a beautiful new facility, but also make sure you're well taken care of there as well as just doing great work." },
];

export default function TestimonialsPage() {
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
            Patient Reviews
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-display text-white"
          >
            What Our Patients Say
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <span className="text-white/80 text-sm font-medium">5.0 out of 5</span>
            <span className="text-white/50 text-sm">·</span>
            <span className="text-white/60 text-sm">19 verified reviews</span>
          </motion.div>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Quote className="w-10 h-10 text-gold-200 mx-auto mb-6" />
            <p className="text-h2 text-primary-900 leading-relaxed italic font-normal">
              &ldquo;{testimonials[0].text}&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <span className="font-heading font-semibold text-primary-900">— {testimonials[0].name}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Reviews Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(1).map((t, i) => (
              <motion.div
                key={t.name + i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-body text-gray-600 flex-1">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 font-heading font-semibold text-primary-900 text-sm">— {t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
