import { create } from "zustand";
import {
  SENSOR_CONFIGS,
  HistoryMap,
  ReadingMap,
  SensorType,
} from "@/types/sensor";
import {
  checkStatus,
  generateInitialHistory,
  generateInitialReadings,
  generateNextReading,
  roundFor,
  formatTime,
} from "@/utils/sensor";

interface DashboardState {
  sensors: ReadingMap;
  history: HistoryMap;
  lastUpdate: number;
  isLive: boolean;
  tick: number;
  startSimulation: () => void;
  stopSimulation: () => void;
}

let timer: ReturnType<typeof setInterval> | null = null;

export const useDashboardStore = create<DashboardState>((set, get) => ({
  sensors: generateInitialReadings(),
  history: generateInitialHistory(),
  lastUpdate: Date.now(),
  isLive: true,
  tick: 0,

  startSimulation: () => {
    if (timer) return;
    set({ isLive: true });
    timer = setInterval(() => {
      const { sensors, history } = get();
      const newReadings: ReadingMap = { ...sensors };
      const newHistory: HistoryMap = { ...history };
      const now = Date.now();

      (Object.keys(SENSOR_CONFIGS) as SensorType[]).forEach((type) => {
        const config = SENSOR_CONFIGS[type];
        const next = generateNextReading(sensors[type].value, config);
        const rounded = roundFor(type, next);
        newReadings[type] = {
          value: rounded,
          timestamp: now,
          status: checkStatus(rounded, config),
        };
        const arr = [...history[type]];
        arr.shift();
        arr.push({ time: formatTime(now), value: rounded, timestamp: now });
        newHistory[type] = arr;
      });

      set({
        sensors: newReadings,
        history: newHistory,
        lastUpdate: now,
        tick: get().tick + 1,
      });
    }, 3000);
  },

  stopSimulation: () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    set({ isLive: false });
  },
}));
