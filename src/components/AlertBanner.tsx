import { AlertTriangle, Thermometer, Droplets, CloudFog, Sun, X } from "lucide-react";
import { ReadingMap, SENSOR_CONFIGS, SensorType } from "@/types/sensor";
import { statusColor, statusLabel } from "@/utils/sensor";
import clsx from "clsx";

const ICONS = {
  temperature: Thermometer,
  humidity: Droplets,
  co2: CloudFog,
  light: Sun,
};

interface AlertBannerProps {
  sensors: ReadingMap;
  onDismiss?: () => void;
}

export default function AlertBanner({ sensors, onDismiss }: AlertBannerProps) {
  const abnormal = (Object.keys(SENSOR_CONFIGS) as SensorType[]).filter(
    (t) => sensors[t].status !== "normal",
  );

  if (abnormal.length === 0) return null;

  const hasCritical = abnormal.some((t) => sensors[t].status === "critical");

  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-2xl border p-4 backdrop-blur-md animate-pulse-soft",
        hasCritical
          ? "border-red-500/60 bg-gradient-to-r from-red-900/60 via-red-800/40 to-orange-900/40"
          : "border-amber-500/50 bg-gradient-to-r from-amber-900/50 via-amber-800/30 to-orange-900/30",
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <div
          className={clsx(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            hasCritical ? "bg-red-500/20" : "bg-amber-500/20",
          )}
        >
          <AlertTriangle
            size={20}
            className={hasCritical ? "text-red-400 animate-blink" : "text-amber-400"}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-display text-base font-semibold text-cream-50">
            {hasCritical ? "环境指标危险，请立即检查！" : "环境指标偏离正常范围"}
          </div>
          <div className="mt-1 flex flex-wrap gap-2">
            {abnormal.map((t) => {
              const config = SENSOR_CONFIGS[t];
              const reading = sensors[t];
              const color = statusColor(reading.status);
              const Icon = ICONS[t];
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs backdrop-blur-sm"
                  style={{
                    borderColor: `${color}66`,
                    backgroundColor: `${color}18`,
                    color,
                  }}
                >
                  <Icon size={13} />
                  <span className="font-medium text-cream-50/90">{config.name}</span>
                  <span className="font-bold">{reading.value}{config.unit}</span>
                  <span className="text-[10px] uppercase opacity-80">{statusLabel(reading.status)}</span>
                </span>
              );
            })}
          </div>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cream-100/70 transition hover:bg-white/10 hover:text-cream-50"
            aria-label="关闭告警"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
