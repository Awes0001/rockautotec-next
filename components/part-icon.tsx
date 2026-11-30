import {
  Disc, Gauge, Settings, Thermometer, Zap, Fuel, Flame, Wind, Lightbulb, Car,
  CircleDot, Rocket, Truck, Snowflake, Cog, Filter,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Disc, Gauge, Settings, Thermometer, Zap, Fuel, Flame, Wind, Lightbulb, Car,
  CircleDot, Rocket, Truck, Snowflake, Cog, Filter,
};


/** Subtle per-slot variation so a 4-image gallery built from one icon family doesn't look like 4 copies of the same tile. */
const VARIANT_TRANSFORMS = ["rotate-0 scale-100", "rotate-6 scale-95", "-rotate-6 scale-95", "rotate-3 scale-90"];

/**
 * Renders a category-specific icon tile in place of a product photo.
 * Used everywhere a part doesn't have licensed product photography —
 * avoids ever showing an unrelated stock/lifestyle image.
 */
export default function PartIcon({
  iconName,
  className = "",
  iconClassName = "h-10 w-10",
  variant,
  zoom = false,
}: {
  /** Kept for call-site compatibility; the light design uses one neutral tile for every category. */
  category?: string;
  iconName: string;
  className?: string;
  iconClassName?: string;
  /** 0-3 — picks a slightly different rotation/scale so gallery thumbnails read as distinct shots. Omit for the default look used everywhere else. */
  variant?: number;
  /** Scales the icon up on hover — used by the product page's main gallery image. */
  zoom?: boolean;
}) {
  const Icon = ICONS[iconName] ?? Settings;
  const transform = variant !== undefined ? VARIANT_TRANSFORMS[variant % VARIANT_TRANSFORMS.length] : "";

  return (
    <div
      className={`group/icon flex items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-50 to-zinc-200 ring-1 ring-inset ring-zinc-200 ${className}`}
    >
      <Icon
        className={`${iconClassName} text-brand-600 transition-transform duration-300 ${transform} ${
          zoom ? "group-hover/icon:scale-125" : ""
        }`}
        strokeWidth={1.5}
      />
    </div>
  );
}
