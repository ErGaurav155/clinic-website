import Link from "next/link";
import { CalendarCheck, Phone, Send } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { clinicConfig } from "@/lib/clinicConfig";
import { whatsappUrl } from "@/lib/utils";

export function CallButton({ label = "Call Clinic" }: { label?: string }) {
  return (
    <a className={buttonVariants({ variant: "outline" })} href={`tel:${clinicConfig.phoneNumber}`}>
      <Phone className="h-4 w-4" />
      {label}
    </a>
  );
}

export function WhatsAppButton({ label = "WhatsApp Now" }: { label?: string }) {
  return (
    <a
      className={buttonVariants({ variant: "secondary" })}
      href={whatsappUrl(clinicConfig.whatsappNumber, "Hi, I want to book a clinic appointment.")}
      target="_blank"
      rel="noreferrer"
    >
      <Send className="h-4 w-4" />
      {label}
    </a>
  );
}

export function BookButton({ label = "Book Appointment" }: { label?: string }) {
  return (
    <Link href="/appointment">
      <Button size="lg">
        <CalendarCheck className="h-5 w-5" />
        {label}
      </Button>
    </Link>
  );
}
