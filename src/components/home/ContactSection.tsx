"use client";

import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-soft-gray">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Schedule Your Consultation"
          subtitle="Free consultations, second opinions, and X-rays. Your visit includes a comprehensive evaluation with Dr. April and a clear, personalized treatment plan."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-8">
              <h3 className="font-display text-2xl font-semibold text-deep-navy mb-6">
                Contact Information
              </h3>
              <ul className="space-y-5">
                <li>
                  <a href={SITE.phoneHref} className="flex items-start gap-4 group">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-champagne-gold/10 group-hover:bg-champagne-gold/20 transition-colors">
                      <Phone className="h-5 w-5 text-champagne-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Phone</p>
                      <p className="font-semibold text-deep-navy group-hover:text-champagne-gold transition-colors">{SITE.phone}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href={`sms:${SITE.phone.replace(/-/g, "")}`} className="flex items-start gap-4 group">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-champagne-gold/10 group-hover:bg-champagne-gold/20 transition-colors">
                      <MessageCircle className="h-5 w-5 text-champagne-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Text Us</p>
                      <p className="font-semibold text-deep-navy group-hover:text-champagne-gold transition-colors">{SITE.phone}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="flex items-start gap-4 group">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-champagne-gold/10 group-hover:bg-champagne-gold/20 transition-colors">
                      <Mail className="h-5 w-5 text-champagne-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Email</p>
                      <p className="font-semibold text-deep-navy group-hover:text-champagne-gold transition-colors">{SITE.email}</p>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-champagne-gold/10">
                    <MapPin className="h-5 w-5 text-champagne-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">Address</p>
                    <p className="font-semibold text-deep-navy">
                      {SITE.address.street}<br />
                      {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button href={SITE.phoneHref} className="flex-1 justify-center">
                  <Phone className="h-4 w-4" />
                  Call Now
                </Button>
                <Button href={`sms:${SITE.phone.replace(/-/g, "")}`} variant="secondary" className="flex-1 justify-center">
                  <MessageCircle className="h-4 w-4" />
                  Text Us
                </Button>
              </div>
            </div>

            <div className="rounded-3xl bg-deep-navy p-8 text-luxury-white">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="h-5 w-5 text-champagne-gold" />
                <h3 className="font-display text-xl font-semibold">Office Hours</h3>
              </div>
              <ul className="space-y-2">
                {SITE.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-sm text-luxury-white/70">
                    <span>{h.day}</span>
                    <span className="text-luxury-white">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] lg:h-auto min-h-[400px]">
            <iframe
              title="Distinctive Dental Implants Location"
              src="https://maps.google.com/maps?q=8333+Greenway+Blvd+Suite+190+Middleton+WI+53562&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
