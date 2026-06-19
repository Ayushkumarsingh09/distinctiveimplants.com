"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Award, ArrowRight } from "lucide-react";
import { DR_APRIL_CREDENTIALS } from "@/lib/constants";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function DoctorSpotlight() {
  return (
    <section id="doctor" className="section-padding bg-luxury-white overflow-hidden">
      <div className="container-premium">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-lg mx-auto lg:mx-0 overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={imageUrl(images.drApril, 1500)}
                alt="Dr. April Tressler, DDS, AFAAID"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-6 shadow-xl hidden md:block animate-float">
              <p className="font-display text-3xl font-semibold text-champagne-gold">AFAAID</p>
              <p className="text-sm text-text-muted mt-1">Associate Fellow,<br />American Academy of Implant Dentistry</p>
            </div>
            <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full border-2 border-champagne-gold/30 hidden lg:block" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading
              eyebrow="Your Implant Expert"
              title="Meet Dr. April Tressler"
              subtitle="DDS, AFAAID — Where engineering precision meets compassionate implant artistry."
              align="left"
            />

            <div className="space-y-5 text-text-muted leading-relaxed -mt-8">
              <p>
                A native Wisconsinite and West Point graduate, Dr. April brings an engineer&apos;s precision to implant dentistry. After serving in the US Navy, she earned her DDS from the University of Iowa College of Dentistry and discovered her passion for dental implants in 2019.
              </p>
              <p>
                She completed the AAID Maxicourse for implant mastery and is currently advancing her surgical credentials through a mini-residency at the Dental Implant Learning Center in New York City. Her mission: life-changing smile restorations with comfort, transparency, and expertise.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-soft-gray p-6">
                <GraduationCap className="h-6 w-6 text-champagne-gold mb-3" />
                <h4 className="font-semibold text-deep-navy mb-3">Education</h4>
                <ul className="space-y-2">
                  {DR_APRIL_CREDENTIALS.education.map((item) => (
                    <li key={item} className="text-sm text-text-muted">{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-soft-gray p-6">
                <Award className="h-6 w-6 text-champagne-gold mb-3" />
                <h4 className="font-semibold text-deep-navy mb-3">Affiliations</h4>
                <ul className="space-y-2">
                  {DR_APRIL_CREDENTIALS.affiliations.slice(0, 3).map((item) => (
                    <li key={item} className="text-sm text-text-muted">{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <Button href="#contact">
                Schedule With Dr. April
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
