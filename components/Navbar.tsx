import Link from "next/link";
import { Menu, Stethoscope } from "lucide-react";
import { clinicConfig } from "@/lib/clinicConfig";
import { BookButton, CallButton, WhatsAppButton } from "./CTAButtons";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Doctors", "/doctors"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#d9e6ef]/80 bg-white/90 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between">
        <Link className="flex items-center gap-3 font-bold text-[#102033]" href="/">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#087c8f] text-white">
            <Stethoscope className="h-5 w-5" />
          </span>
          <span className="text-lg">{clinicConfig.logoText}</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-[#5d7088] lg:flex">
          {links.map(([label, href]) => (
            <Link className="transition hover:text-[#087c8f]" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <CallButton />
          <WhatsAppButton />
          <BookButton label="Book" />
        </div>
        <details className="relative lg:hidden">
          <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full border border-[#d9e6ef] bg-white">
            <Menu className="h-5 w-5" />
          </summary>
          <div className="absolute right-0 mt-3 w-64 rounded-[8px] border border-[#d9e6ef] bg-white p-3 shadow-2xl">
            {links.map(([label, href]) => (
              <Link className="block rounded-[8px] px-4 py-3 text-sm font-semibold hover:bg-[#eef9fa]" href={href} key={href}>
                {label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2">
              <BookButton label="Book Appointment" />
              <WhatsAppButton />
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
