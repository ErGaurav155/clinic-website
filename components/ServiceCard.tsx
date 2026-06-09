import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { clinicConfig } from "@/lib/clinicConfig";

type Service = (typeof clinicConfig.services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative h-48 overflow-hidden">
        <Image className="object-cover transition duration-500 group-hover:scale-105" fill src={service.image} alt={service.title} sizes="(max-width: 768px) 100vw, 33vw" />
        <div className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-[#087c8f] shadow-lg">
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <CardContent>
        <h3 className="text-xl font-bold text-[#102033]">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[#5d7088]">{service.description}</p>
        <div className="mt-5 grid gap-2">
          {service.benefits.map((benefit) => (
            <span className="flex items-center gap-2 text-sm text-[#42566d]" key={benefit}>
              <CheckCircle2 className="h-4 w-4 text-[#25b7b4]" />
              {benefit}
            </span>
          ))}
        </div>
        <Link className={buttonVariants({ variant: "secondary", className: "mt-6 w-full" })} href={`/appointment?service=${encodeURIComponent(service.title)}`}>
          Book Appointment <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
