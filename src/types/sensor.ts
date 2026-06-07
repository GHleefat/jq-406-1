export type SensorType = "temperature" | "humidity" | "co2" | "light";

export type SensorStatus = "normal" | "high" | "low" | "critical";

export interface SensorReading {
  value: number;
  timestamp: number;
  status: SensorStatus;
}

export interface SensorConfig {
  type: SensorType;
  name: string;
  unit: string;
  min: number;
  max: number;
  normalMin: number;
  normalMax: number;
  criticalMin?: number;
  criticalMax?: number;
  ideal: number;
  step: number;
  icon:
    | "thermometer"
    | "droplets"
    | "cloud-fog"
    | "sun";
  color: string;
}

export interface SensorHistoryPoint {
  time: string;
  value: number;
  timestamp: number;
}

export type HistoryMap = Record<SensorType, SensorHistoryPoint[]>;

export type ReadingMap = Record<SensorType, SensorReading>;

export const SENSOR_CONFIGS: Record<SensorType, SensorConfig> = {
  temperature: {
    type: "temperature",
    name: "温度",
    unit: "°C",
    min: 0,
    max: 40,
    normalMin: 18,
    normalMax: 24,
    criticalMin: 10,
    criticalMax: 30,
    ideal: 21,
    step: 0.35,
    icon: "thermometer",
    color: "#ef4444",
  },
  humidity: {
    type: "humidity",
    name: "湿度",
    unit: "%",
    min: 0,
    max: 100,
    normalMin: 80,
    normalMax: 95,
    criticalMin: 60,
    criticalMax: 99,
    ideal: 88,
    step: 0.9,
    icon: "droplets",
    color: "#3b82f6",
  },
  co2: {
    type: "co2",
    name: "CO₂ 浓度",
    unit: "ppm",
    min: 0,
    max: 2500,
    normalMin: 400,
    normalMax: 1000,
    criticalMin: 250,
    criticalMax: 1800,
    ideal: 600,
    step: 28,
    icon: "cloud-fog",
    color: "#a855f7",
  },
  light: {
    type: "light",
    name: "光照强度",
    unit: "lux",
    min: 0,
    max: 2000,
    normalMin: 200,
    normalMax: 800,
    criticalMin: 30,
    criticalMax: 1400,
    ideal: 500,
    step: 35,
    icon: "sun",
    color: "#f59e0b",
  },
};
