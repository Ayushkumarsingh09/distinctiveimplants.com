import { Phone, Calendar, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="grid grid-cols-3 bg-deep-navy border-t border-champagne-gold/20 shadow-2xl">
        <a
          href={SITE.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-3 text-luxury-white transition-colors hover:bg-navy-light active:bg-navy-light"
        >
          <Phone className="h-5 w-5 text-champagne-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Call</span>
        </a>
        <a
          href="#contact"
          className="flex flex-col items-center justify-center gap-1 py-3 bg-champagne-gold text-deep-navy transition-colors hover:bg-gold-light active:bg-gold-light"
        >
          <Calendar className="h-5 w-5" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Consult</span>
        </a>
        <a
          href={`sms:${SITE.phone.replace(/-/g, "")}`}
          className="flex flex-col items-center justify-center gap-1 py-3 text-luxury-white transition-colors hover:bg-navy-light active:bg-navy-light"
        >
          <MessageCircle className="h-5 w-5 text-champagne-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Text Us</span>
        </a>
      </div>
    </div>
  );
}
