"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IMPLANT_STEPS } from "@/lib/constants";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";

const stepImages = [
  images.office3,
  images.implant,
  images.office1,
  images.hero,
];

export default function ImplantJourney() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="journey" className="section-padding bg-luxury-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Your Journey"
          title="The Implant Experience"
          subtitle="Four carefully designed stages from digital planning to your final, confident smile."
        />

        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={imageUrl(stepImages[activeStep], 1500)}
                  alt={IMPLANT_STEPS[activeStep].title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block rounded-full bg-champagne-gold px-4 py-1 text-sm font-semibold text-deep-navy">
                    Step {IMPLANT_STEPS[activeStep].step}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-luxury-white md:text-3xl">
                    {IMPLANT_STEPS[activeStep].title}
                  </h3>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            {IMPLANT_STEPS.map((step, i) => (
              <button
                key={step.step}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left rounded-2xl p-6 transition-all duration-300 border ${
                  activeStep === i
                    ? "bg-deep-navy text-luxury-white border-deep-navy shadow-xl"
                    : "bg-soft-gray text-deep-navy border-transparent hover:border-champagne-gold/30"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      activeStep === i
                        ? "bg-champagne-gold text-deep-navy"
                        : "bg-champagne-gold/20 text-champagne-gold"
                    }`}
                  >
                    {step.step}
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-semibold">{step.title}</h4>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        activeStep === i ? "text-luxury-white/70" : "text-text-muted"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
