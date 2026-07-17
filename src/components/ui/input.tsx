import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/utils";

export function Input({ className, ...props }: ComponentPropsWithoutRef<"input">) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-md border border-[var(--border)] bg-white px-4 text-base text-[var(--main-text)] outline-none transition focus:border-[var(--primary-blue)] focus:bg-[var(--soft-blue-bg)]",
        className,
      )}
      {...props}
    />
  );
}
