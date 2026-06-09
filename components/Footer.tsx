import Link from "next/link";
import { MapPin, Phone, Send, Stethoscope } from "lucide-react";
import { clinicConfig } from "@/lib/clinicConfig";
import { whatsappUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-[#102033] pb-24 pt-14 text-white md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center gap-3 text-xl font-bold">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#25b7b4]">
              <Stethoscope className="h-5 w-5" />
            </span>
            {clinicConfig.clinicName}
          </div>
          <p className="max-w-md text-sm leading-7 text-white/72">
            Premium, patient-first healthcare with fast appointment confirmation, specialist doctors, modern facilities, and clear care plans.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>
          {["Services", "Doctors", "About", "Contact", "Book Appointment"].map((item) => (
            <Link className="block py-1.5 text-sm text-white/72 hover:text-white" href={item === "Book Appointment" ? "/appointment" : `/${item.toLowerCase()}`} key={item}>
              {item}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="mb-4 font-bold">Contact</h3>
          <p className="mb-3 flex gap-2 text-sm text-white/72"><MapPin className="mt-1 h-4 w-4 shrink-0" />{clinicConfig.address}</p>
          <a className="mb-3 flex gap-2 text-sm text-white/72 hover:text-white" href={`tel:${clinicConfig.phoneNumber}`}><Phone className="h-4 w-4" />{clinicConfig.phoneNumber}</a>
          <a className="flex gap-2 text-sm text-white/72 hover:text-white" href={whatsappUrl(clinicConfig.whatsappNumber, "Hi, I want to book a clinic appointment.")}><Send className="h-4 w-4" />WhatsApp appointment desk</a>
        </div>
      </div>
      <div className="container-x mt-10 border-t border-white/10 pt-6 text-sm text-white/55">
        © {new Date().getFullYear()} {clinicConfig.clinicName}. All rights reserved.
      </div>
    </footer>
  );
}
