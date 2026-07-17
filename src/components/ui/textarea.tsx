import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/utils";

export function Textarea({ className, ...props }: ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-y rounded-md border border-[var(--border)] bg-white px-4 py-3 text-base text-[var(--main-text)] outline-none transition focus:border-[var(--primary-blue)] focus:bg-[var(--soft-blue-bg)]",
        className,
      )}
      {...props}
    />
  );
}
