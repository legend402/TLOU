import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k"
  }
  return num.toString()
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
}

export function getStatusColor(status: string): string {
  const statusMap: Record<string, string> = {
    "存活": "text-green-400",
    "已故": "text-red-400",
    "存活 (免疫者)": "text-green-400",
    "敌对": "text-red-400",
  }
  return statusMap[status] || "text-gray-400"
}
