import {
  Bell,
  Gift,
  Heart,
  Snowflake,
  Sparkles,
  Star,
  TreePine,
} from 'lucide-react';

const ICONS = {
  star: Star,
  heart: Heart,
  gift: Gift,
  sparkles: Sparkles,
  snowflake: Snowflake,
  bell: Bell,
  tree: TreePine,
};

export default function LetterIcon({ name, size = 18, className = '' }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
