import Image from "next/image";
import Link from "next/link";
import { CalendarDays, GraduationCap, IndianRupee, Stethoscope } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { clinicConfig } from "@/lib/clinicConfig";

type Doctor = (typeof clinicConfig.doctors)[number];

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative h-72 overflow-hidden bg-[#e6f7f7]">
        <Image className="object-cover transition duration-500 group-hover:scale-105" fill src={doctor.image} alt={doctor.name} sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <CardContent>
        <h3 className="text-xl font-bold text-[#102033]">{doctor.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#087c8f]">{doctor.specialization}</p>
        <div className="mt-5 grid gap-3 text-sm text-[#5d7088]">
          <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-[#25b7b4]" />{doctor.qualification}</span>
          <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-[#25b7b4]" />{doctor.experience}</span>
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#25b7b4]" />{doctor.availableDays}</span>
          <span className="flex items-center gap-2"><IndianRupee className="h-4 w-4 text-[#25b7b4]" />{doctor.consultationFee}</span>
        </div>
        <Link className={buttonVariants({ className: "mt-6 w-full" })} href={`/appointment?doctor=${encodeURIComponent(doctor.name)}`}>
          Book with Doctor
        </Link>
      </CardContent>
    </Card>
  );
}
