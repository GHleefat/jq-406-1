import { useEffect } from "react";
import { TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import SensorCard from "@/components/SensorCard";
import TrendChart from "@/components/TrendChart";
import AlertBanner from "@/components/AlertBanner";
import { useDashboardStore } from "@/store/useDashboardStore";
import { SENSOR_CONFIGS, SensorType } from "@/types/sensor";
import { statusColor } from "@/utils/sensor";

export default function Home() {
  const sensors = useDashboardStore((s) => s.sensors);
  const history = useDashboardStore((s) => s.history);
  const startSimulation = useDashboardStore((s) => s.startSimulation);

  useEffect(() => {
    startSimulation();
    return () => useDashboardStore.getState().stopSimulation();
  }, [startSimulation]);

  const types = Object.keys(SENSOR_CONFIGS) as SensorType[];

  return (
    <div className="relative min-h-screen w-full">
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <Header />

        <div className="mt-6">
          <AlertBanner sensors={sensors} />
        </div>

        <section className="mt-6">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-4 w-1 rounded-full bg-emerald-500" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100/80">
              实时环境指标
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {types.map((t) => (
              <SensorCard key={t} config={SENSOR_CONFIGS[t]} reading={sensors[t]} />
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-4 w-1 rounded-full bg-sky-500" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100/80">
              24 小时趋势
            </h2>
            <TrendingUp size={14} className="text-cream-100/50" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {types.map((t) => {
              const config = SENSOR_CONFIGS[t];
              const reading = sensors[t];
              const color = statusColor(reading.status);
              return (
                <div
                  key={t}
                  className="rounded-2xl border border-white/10 bg-forest-900/50 p-4 shadow-card backdrop-blur-sm"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: config.color, boxShadow: `0 0 8px ${config.color}` }}
                      />
                      <span className="font-display text-sm font-semibold text-cream-50">
                        {config.name}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span
                        className="font-mono text-xl font-bold"
                        style={{ color }}
                      >
                        {reading.value}
                      </span>
                      <span className="font-mono text-[11px] text-cream-100/50">
                        {config.unit}
                      </span>
                    </div>
                  </div>
                  <TrendChart
                    config={config}
                    history={history[t]}
                    color={config.color}
                  />
                </div>
              );
            })}
          </div>
        </section>

        <footer className="mt-10 pb-6 text-center font-mono text-[11px] text-cream-100/30">
          🍄 菌菇棚智能监控系统 · 数据每 3 秒自动刷新
        </footer>
      </div>
    </div>
  );
}
