"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { PATIENT_STORIES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PatientStories() {
  return (
    <section className="section-padding bg-deep-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-champagne-gold blur-3xl" />
      </div>

      <div className="container-premium relative z-10">
        <SectionHeading
          eyebrow="Patient Success Stories"
          title="Confidence Restored"
          subtitle="Real stories from patients who transformed their smiles — and their lives."
          light
        />

        <div className="grid gap-8 md:grid-cols-3">
          {PATIENT_STORIES.map((story, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card rounded-3xl p-8 flex flex-col"
            >
              <Quote className="h-8 w-8 text-champagne-gold/40 mb-4" />
              <p className="text-luxury-white/80 leading-relaxed flex-1 italic">
                &ldquo;{story.quote}&rdquo;
              </p>
              <div className="mt-8 pt-6 border-t border-luxury-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-luxury-white">{story.author}</p>
                    <p className="text-sm text-champagne-gold mt-1">{story.outcome}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: story.rating }).map((_, j) => (
                      <svg key={j} className="h-4 w-4 text-champagne-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
