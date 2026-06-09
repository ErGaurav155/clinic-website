import { CalendarCheck } from "lucide-react";
import { clinicConfig } from "@/lib/clinicConfig";

export function DoctorAvailabilityCard() {
  return (
    <div className="grid gap-3">
      {clinicConfig.doctors.slice(0, 4).map((doctor) => (
        <div className="flex items-center justify-between rounded-[8px] border border-[#d9e6ef] bg-white p-4" key={doctor.name}>
          <div>
            <p className="font-bold text-[#102033]">{doctor.name}</p>
            <p className="text-sm text-[#5d7088]">{doctor.specialization}</p>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-[#e6f7f7] px-3 py-2 text-xs font-bold text-[#087c8f]">
            <CalendarCheck className="h-4 w-4" />
            {doctor.availableDays}
          </span>
        </div>
      ))}
    </div>
  );
}
