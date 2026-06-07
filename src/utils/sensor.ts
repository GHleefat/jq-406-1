import {
  SENSOR_CONFIGS,
  SensorConfig,
  SensorHistoryPoint,
  SensorReading,
  SensorStatus,
  SensorType,
} from "@/types/sensor";

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function formatTime(timestamp: number): string {
  const d = new Date(timestamp);
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
}

export function formatFullTime(timestamp: number): string {
  const d = new Date(timestamp);
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  const ss = d.getSeconds().toString().padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function formatDate(timestamp: number): string {
  const d = new Date(timestamp);
  const y = d.getFullYear();
  const m = (d.getMonth() + 1).toString().padStart(2, "0");
  const day = d.getDate().toString().padStart(2, "0");
  const week = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][d.getDay()];
  return `${y}年${m}月${day}日 ${week}`;
}

export function checkStatus(value: number, config: SensorConfig): SensorStatus {
  if (config.criticalMin !== undefined && value < config.criticalMin) return "critical";
  if (config.criticalMax !== undefined && value > config.criticalMax) return "critical";
  if (value < config.normalMin) return "low";
  if (value > config.normalMax) return "high";
  return "normal";
}

export function statusLabel(status: SensorStatus): string {
  switch (status) {
    case "normal":
      return "正常";
    case "high":
      return "偏高";
    case "low":
      return "偏低";
    case "critical":
      return "危险";
  }
}

export function statusColor(status: SensorStatus): string {
  switch (status) {
    case "normal":
      return "#10b981";
    case "high":
      return "#f59e0b";
    case "low":
      return "#3b82f6";
    case "critical":
      return "#ef4444";
  }
}

function gaussianRandom(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

export function generateNextReading(
  prevValue: number,
  config: SensorConfig,
  forceSpike = false,
): number {
  const pull = (config.ideal - prevValue) * 0.015;
  const drift = gaussianRandom() * config.step;
  let spike = 0;
  if (forceSpike || Math.random() < 0.02) {
    const dir = Math.random() < 0.5 ? -1 : 1;
    spike = dir * config.step * (3 + Math.random() * 4);
  }
  return clamp(prevValue + drift + pull + spike, config.min, config.max);
}

export function generateInitialHistory(): Record<SensorType, SensorHistoryPoint[]> {
  const history: Record<SensorType, SensorHistoryPoint[]> = {
    temperature: [],
    humidity: [],
    co2: [],
    light: [],
  };

  const now = Date.now();
  const interval = 5 * 60 * 1000;
  const points = 288;

  (Object.keys(SENSOR_CONFIGS) as SensorType[]).forEach((type) => {
    const config = SENSOR_CONFIGS[type];
    let value = config.ideal;
    for (let i = points - 1; i >= 0; i--) {
      const ts = now - i * interval;
      value = generateNextReading(value, config);
      history[type].push({
        time: formatTime(ts),
        value: Number(value.toFixed(type === "temperature" ? 1 : type === "humidity" ? 1 : 0)),
        timestamp: ts,
      });
    }
  });

  return history;
}

export function generateInitialReadings(): Record<SensorType, SensorReading> {
  const readings: Partial<Record<SensorType, SensorReading>> = {};
  (Object.keys(SENSOR_CONFIGS) as SensorType[]).forEach((type) => {
    const config = SENSOR_CONFIGS[type];
    const value = config.ideal + (Math.random() - 0.5) * config.step * 3;
    const clamped = clamp(value, config.min, config.max);
    readings[type] = {
      value: Number(clamped.toFixed(type === "temperature" ? 1 : type === "humidity" ? 1 : 0)),
      timestamp: Date.now(),
      status: checkStatus(clamped, config),
    };
  });
  return readings as Record<SensorType, SensorReading>;
}

export function roundFor(type: SensorType, value: number): number {
  const digits = type === "temperature" || type === "humidity" ? 1 : 0;
  return Number(value.toFixed(digits));
}
