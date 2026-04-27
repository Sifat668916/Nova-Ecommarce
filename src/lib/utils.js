import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility for combining Tailwind classes with merging support.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Formatting currency as BDT (৳)
 */
export function formatCurrency(amount) {
  // Assuming the base prices are in a USD-like scale, 
  // we multiply by 115 for a realistic BDT value.
  const bdtAmount = amount * 115;
  
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(bdtAmount);
}