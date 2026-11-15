import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** cn da cópia do Lovable: junta classes e resolve conflitos do Tailwind. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
