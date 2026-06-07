import { Thermometer, Droplets, CloudFog, Sun, LucideIcon } from "lucide-react";
import { SensorConfig, SensorReading, SensorStatus } from "@/types/sensor";
import { statusColor, statusLabel } from "@/utils/sensor";
import Gauge from "./Gauge";
import clsx from "clsx";

interface SensorCardProps {
  config: SensorConfig;
  reading: SensorReading;
}

const ICONS: Record<SensorConfig["icon"], LucideIcon> = {
  thermometer: Thermometer,
  droplets: Droplets,
  "cloud-fog": CloudFog,
  sun: Sun,
};

function glowClass(status: SensorStatus): string {
  switch (status) {
    case "normal":
      return "shadow-glow";
    case "high":
      return "shadow-glow-high";
    case "low":
      return "shadow-glow-low";
    case "critical":
      return "shadow-glow-critical";
  }
}

function borderClass(status: SensorStatus): string {
  switch (status) {
    case "normal":
      return "border-emerald-500/30";
    case "high":
      return "border-amber-500/50";
    case "low":
      return "border-sky-500/50";
    case "critical":
      return "border-red-500/70";
  }
}

export default function SensorCard({ config, reading }: SensorCardProps) {
  const Icon = ICONS[config.icon];
  const color = statusColor(reading.status);
  const abnormal = reading.status !== "normal";

  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-2xl border bg-forest-900/60 p-5 backdrop-blur-sm transition-all duration-500",
        "shadow-card",
        borderClass(reading.status),
        abnormal && glowClass(reading.status),
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${color}, transparent 60%)`,
        }}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${color}22`, color }}
          >
            <Icon size={18} strokeWidth={2.2} />
          </div>
          <div>
            <div className="text-[13px] font-medium text-cream-200/80">{config.name}</div>
            <div className="font-mono text-[11px] text-cream-100/40">
              范围 {config.normalMin}~{config.normalMax} {config.unit}
            </div>
          </div>
        </div>

        <span
          className={clsx(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
            abnormal && "animate-blink",
          )}
          style={{
            backgroundColor: `${color}1f`,
            color,
            border: `1px solid ${color}55`,
          }}
        >
          {statusLabel(reading.status)}
        </span>
      </div>

      <div className="relative mt-4 flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5">
            <span
              className={clsx(
                "font-mono font-bold leading-none tracking-tight text-cream-50 text-shadow-glow",
                "text-5xl sm:text-5xl md:text-6xl",
                abnormal && "animate-pulse-soft",
              )}
              style={{ color }}
            >
              {reading.value}
            </span>
            <span className="font-mono text-lg font-medium text-cream-100/50">{config.unit}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-forest-800/70">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${Math.max(
                  2,
                  Math.min(100, ((reading.value - config.min) / (config.max - config.min)) * 100),
                )}%`,
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}`,
              }}
            />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[10px] text-cream-100/35">
            <span>{config.min}</span>
            <span className="text-emerald-400/70">理想 {config.ideal}</span>
            <span>{config.max}</span>
          </div>
        </div>

        <div className="hidden shrink-0 sm:block">
          <Gauge value={reading.value} config={config} status={reading.status} size={128} />
        </div>
      </div>
    </div>
  );
}
