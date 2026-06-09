import { clinicConfig } from "@/lib/clinicConfig";

export function GoogleMap() {
  const query = encodeURIComponent(clinicConfig.address);
  return (
    <div className="overflow-hidden rounded-[8px] border border-[#d9e6ef] shadow-xl">
      <iframe
        className="h-[360px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        title={`${clinicConfig.clinicName} map`}
      />
    </div>
  );
}
