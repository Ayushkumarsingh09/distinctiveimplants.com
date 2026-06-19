"use client";

import { motion } from "framer-motion";
import { NEW_PATIENT_STEPS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function NewPatientJourney() {
  return (
    <section className="section-padding bg-luxury-white overflow-hidden">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Getting Started"
          title="Your New Patient Journey"
          subtitle="From your first call to your final smile — every step is designed to be clear, comfortable, and exciting."
        />

        <div className="relative">
          <div className="absolute top-8 left-0 right-0 h-px bg-champagne-gold/30 hidden lg:block" />

          <div className="grid gap-8 lg:grid-cols-5">
            {NEW_PATIENT_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-deep-navy text-champagne-gold font-display text-xl font-semibold shadow-lg relative z-10">
                  {step.step}
                </div>
                <h3 className="font-display text-lg font-semibold text-deep-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
