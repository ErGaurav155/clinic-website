import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { clinicConfig } from "@/lib/clinicConfig";

type Package = (typeof clinicConfig.healthPackages)[number];

export function HealthPackageCard({ item }: { item: Package }) {
  return (
    <Card className="h-full transition hover:-translate-y-1 hover:shadow-2xl">
      <CardContent>
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#e6f7f7] text-[#087c8f]">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-[#102033]">{item.title}</h3>
        <p className="mt-3 text-3xl font-bold text-[#087c8f]">{item.price}</p>
        <div className="mt-5 grid gap-3">
          {item.features.map((feature) => (
            <span className="flex items-center gap-2 text-sm text-[#5d7088]" key={feature}>
              <Check className="h-4 w-4 text-[#25b7b4]" />
              {feature}
            </span>
          ))}
        </div>
        <Link className={buttonVariants({ variant: "outline", className: "mt-6 w-full" })} href={`/appointment?service=${encodeURIComponent(item.title)}`}>
          Enquire Now
        </Link>
      </CardContent>
    </Card>
  );
}
