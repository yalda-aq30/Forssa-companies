import { Factory, Recycle, Cpu, Truck, Briefcase, type LucideIcon } from 'lucide-react';
import type { Category } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  Factory,
  Recycle,
  Cpu,
  Truck,
  Briefcase,
};

export const accentMap: Record<
  string,
  { bg: string; text: string; border: string; ring: string; dot: string; soft: string }
> = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    ring: 'ring-blue-500/30',
    dot: 'bg-blue-500',
    soft: 'bg-blue-100',
  },
  green: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    ring: 'ring-emerald-500/30',
    dot: 'bg-emerald-500',
    soft: 'bg-emerald-100',
  },
  cyan: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-700',
    border: 'border-cyan-200',
    ring: 'ring-cyan-500/30',
    dot: 'bg-cyan-500',
    soft: 'bg-cyan-100',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    ring: 'ring-amber-500/30',
    dot: 'bg-amber-500',
    soft: 'bg-amber-100',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    ring: 'ring-violet-500/30',
    dot: 'bg-violet-500',
    soft: 'bg-violet-100',
  },
};

export function CategoryIcon({
  category,
  className,
}: {
  category: Category;
  className?: string;
}) {
  const Icon = iconMap[category.icon] ?? Factory;
  return <Icon className={className} />;
}

export function accentFor(category: Category) {
  return accentMap[category.accent] ?? accentMap.blue;
}
