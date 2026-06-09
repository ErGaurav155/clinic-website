import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { clinicConfig } from "@/lib/clinicConfig";

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {clinicConfig.testimonials.map((item) => (
        <Card className="h-full" key={item.name}>
          <CardContent>
            <Quote className="mb-4 h-8 w-8 text-[#25b7b4]" />
            <div className="mb-4 flex gap-1 text-[#f6b73c]">
              {Array.from({ length: 5 }).map((_, index) => <Star className="h-4 w-4 fill-current" key={index} />)}
            </div>
            <p className="text-sm leading-7 text-[#42566d]">{item.text}</p>
            <div className="mt-6 border-t border-[#d9e6ef] pt-4">
              <p className="font-bold text-[#102033]">{item.name}</p>
              <p className="text-sm text-[#087c8f]">{item.service}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
