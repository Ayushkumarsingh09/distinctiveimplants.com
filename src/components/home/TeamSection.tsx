"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { TEAM } from "@/lib/constants";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";

const teamImageMap: Record<string, string> = {
  drApril: images.drApril,
  marcus: images.team.marcus,
  campbell: images.team.campbell,
  amanda: images.team.amanda,
  christy: images.team.christy,
  yolanda: images.team.yolanda,
  alexa: images.team.alexa,
};

export default function TeamSection() {
  const [activeMember, setActiveMember] = useState(0);
  const member = TEAM[activeMember];

  return (
    <section id="team" className="section-padding bg-soft-gray">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Your Care Team"
          title="Meet the Specialized Team"
          subtitle="Friendly, highly trained professionals dedicated to making your experience comfortable, supportive, and genuinely positive."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-2xl"
              >
                <Image
                  src={imageUrl(teamImageMap[member.imageKey], 1000)}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-display text-3xl font-semibold text-luxury-white">{member.name}</h3>
                  <p className="mt-1 text-champagne-gold font-medium">{member.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-6 text-text-muted leading-relaxed">{member.bio}</p>
          </div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {TEAM.map((person, i) => (
                <button
                  key={person.name}
                  onClick={() => setActiveMember(i)}
                  className={`group relative aspect-square overflow-hidden rounded-2xl transition-all duration-300 ${
                    activeMember === i
                      ? "ring-3 ring-champagne-gold shadow-xl scale-[1.02]"
                      : "opacity-70 hover:opacity-100 hover:scale-[1.02]"
                  }`}
                >
                  <Image
                    src={imageUrl(teamImageMap[person.imageKey], 400)}
                    alt={person.name}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 via-deep-navy/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm font-semibold text-luxury-white">{person.name}</p>
                    <p className="text-[10px] text-luxury-white/60 line-clamp-1">{person.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
