"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { images, imageUrl } from "@/lib/images";
import Button from "@/components/ui/Button";

const transformations = [
  {
    before: imageUrl(images.transformation.before1, 1500),
    after: imageUrl(images.transformation.after1, 1500),
    story: "Full smile restoration with implant-supported solution",
    patient: "Implant Patient",
  },
  {
    before: imageUrl(images.transformation.before2, 1500),
    after: imageUrl(images.transformation.after2, 1500),
    story: "Single tooth replacement with natural-looking results",
    patient: "Restoration Patient",
  },
];

export default function TransformationsSection() {
  return (
    <section id="transformations" className="section-padding bg-soft-gray">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Life-Changing Results"
          title="Smile Transformations"
          subtitle="Real patients. Real confidence restored. Drag the slider to see the transformation."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <BeforeAfterSlider
                beforeSrc={item.before}
                afterSrc={item.after}
                alt={item.story}
              />
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-display text-xl font-semibold text-deep-navy">{item.story}</p>
                  <p className="text-sm text-text-muted mt-1">{item.patient}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} className="h-4 w-4 text-champagne-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button href="#contact">Start Your Transformation</Button>
        </motion.div>
      </div>
    </section>
  );
}
