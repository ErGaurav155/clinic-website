import * as React from "react";
import { cn } from "@/lib/utils";
import { inputClass } from "./input";

const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select className={cn(inputClass, "appearance-auto", className)} ref={ref} {...props}>
      {children}
    </select>
  )
);
Select.displayName = "Select";

export { Select };
