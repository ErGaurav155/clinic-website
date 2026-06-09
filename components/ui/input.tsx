import * as React from "react";
import { cn } from "@/lib/utils";

export const inputClass =
  "h-12 w-full rounded-[8px] border border-[#cfe0eb] bg-white px-4 text-sm text-[#102033] outline-none transition focus:border-[#087c8f] focus:ring-4 focus:ring-[#25b7b4]/15";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input className={cn(inputClass, className)} ref={ref} {...props} />
);
Input.displayName = "Input";

export { Input };
