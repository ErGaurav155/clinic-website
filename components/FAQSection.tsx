import { clinicConfig } from "@/lib/clinicConfig";

export function FAQSection() {
  return (
    <div className="mx-auto grid max-w-4xl gap-3">
      {clinicConfig.FAQs.map((item) => (
        <details className="group rounded-[8px] border border-[#d9e6ef] bg-white p-5 shadow-sm" key={item.question}>
          <summary className="cursor-pointer list-none text-base font-bold text-[#102033]">{item.question}</summary>
          <p className="mt-3 text-sm leading-7 text-[#5d7088]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
