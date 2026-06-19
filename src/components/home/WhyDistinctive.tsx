"use client";

import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";
import { WHY_CHOOSE } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap = {
  award: Award,
  heart: Heart,
  shield: Shield,
  users: Users,
};

export default function WhyDistinctive() {
  return (
    <section className="section-padding bg-deep-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-champagne-gold blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-champagne-gold blur-3xl" />
      </div>

      <div className="container-premium relative z-10">
        <SectionHeading
          eyebrow="The Distinctive Difference"
          title="Why Choose Distinctive"
          subtitle="More than dentistry — a premium experience built on expertise, comfort, and genuine care."
          light
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-2xl p-8 hover:border-champagne-gold/40 transition-all duration-300 group"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-champagne-gold/10 group-hover:bg-champagne-gold/20 transition-colors">
                  <Icon className="h-6 w-6 text-champagne-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-luxury-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-luxury-white/60">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
