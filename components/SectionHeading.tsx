import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center"
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "text-left mx-0")}>
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#087c8f]">{eyebrow}</p> : null}
      <h2 className="text-3xl font-bold tracking-normal text-[#102033] md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-[#5d7088] md:text-lg">{text}</p> : null}
    </div>
  );
}
