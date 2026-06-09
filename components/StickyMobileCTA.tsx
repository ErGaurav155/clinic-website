import Link from "next/link";
import { CalendarCheck, Phone, Send } from "lucide-react";
import { clinicConfig } from "@/lib/clinicConfig";
import { whatsappUrl } from "@/lib/utils";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#d9e6ef] bg-white/95 p-2 shadow-2xl backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2 text-xs font-bold text-[#102033]">
        <a className="flex h-12 flex-col items-center justify-center gap-1 rounded-[8px] bg-[#eef9fa]" href={`tel:${clinicConfig.phoneNumber}`}>
          <Phone className="h-4 w-4 text-[#087c8f]" />
          Call
        </a>
        <a
          className="flex h-12 flex-col items-center justify-center gap-1 rounded-[8px] bg-[#e6f7f7]"
          href={whatsappUrl(clinicConfig.whatsappNumber, "Hi, I want to book a clinic appointment.")}
        >
          <Send className="h-4 w-4 text-[#087c8f]" />
          WhatsApp
        </a>
        <Link className="flex h-12 flex-col items-center justify-center gap-1 rounded-[8px] bg-[#087c8f] text-white" href="/appointment">
          <CalendarCheck className="h-4 w-4" />
          Book
        </Link>
      </div>
    </div>
  );
}
