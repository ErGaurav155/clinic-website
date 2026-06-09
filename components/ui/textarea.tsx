import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-[8px] border border-[#cfe0eb] bg-white px-4 py-3 text-sm text-[#102033] outline-none transition focus:border-[#087c8f] focus:ring-4 focus:ring-[#25b7b4]/15",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export { Textarea };
