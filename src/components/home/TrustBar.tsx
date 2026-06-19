import { Award, Shield, Star, Users } from "lucide-react";

const indicators = [
  { icon: Award, label: "AAID Associate Fellow" },
  { icon: Shield, label: "IV Sedation Certified" },
  { icon: Star, label: "5-Star Patient Reviews" },
  { icon: Users, label: "Free Consultations" },
];

export default function TrustBar() {
  return (
    <section className="relative z-20 -mt-16 pb-4">
      <div className="container-premium">
        <div className="glass-card rounded-2xl shadow-2xl px-6 py-5 md:px-10 md:py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {indicators.map((item) => (
              <div key={item.label} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-gold/10">
                  <item.icon className="h-5 w-5 text-champagne-gold" />
                </div>
                <span className="text-sm font-semibold text-deep-navy">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
