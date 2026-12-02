import {
  BarChart3,
  Bot,
  Code2,
  Film,
  Globe2,
  Layers,
  MapPin,
  Palette,
  PenTool,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const ICONS: Record<string, typeof Code2> = {
  Code2,
  Sparkles,
  Smartphone,
  Layers,
  ShoppingBag,
  Bot,
  ShieldCheck,
  Palette,
  Search,
  TrendingUp,
  Share2,
  PenTool,
  BarChart3,
  Film,
  MapPin,
  Globe2,
};

export function ServiceIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Code2;
  return <Icon size={size} color="#ff8c1a" strokeWidth={1.8} />;
}
