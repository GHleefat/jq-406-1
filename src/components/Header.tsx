import { useEffect, useState } from "react";
import { Activity, Wifi, WifiOff } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";
import { formatDate, formatFullTime } from "@/utils/sensor";

export default function Header() {
  const [now, setNow] = useState(() => Date.now());
  const isLive = useDashboardStore((s) => s.isLive);
  const lastUpdate = useDashboardStore((s) => s.lastUpdate);
  const startSimulation = useDashboardStore((s) => s.startSimulation);
  const stopSimulation = useDashboardStore((s) => s.stopSimulation);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="relative">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/30 via-forest-700/60 to-forest-900 shadow-card border border-emerald-500/20">
            <span className="text-2xl select-none">🍄</span>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-400" />
            </span>
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-wide text-cream-50 sm:text-2xl">
              菌菇棚环境监控
            </h1>
            <p className="font-mono text-xs text-cream-100/50">
              {formatDate(now)} · {formatFullTime(now)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-forest-900/60 px-3 py-2 backdrop-blur-sm">
            <div className="flex items-center gap-1.5">
              <Activity size={14} className="text-emerald-400" />
              <span className="font-mono text-[11px] text-cream-100/60">更新</span>
            </div>
            <span className="h-4 w-px bg-white/10" />
            <span className="font-mono text-xs text-cream-50">
              {formatFullTime(lastUpdate)}
            </span>
          </div>

          <button
            onClick={() => (isLive ? stopSimulation() : startSimulation())}
            className={
              "flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-medium transition backdrop-blur-sm " +
              (isLive
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                : "border-white/10 bg-forest-900/60 text-cream-100/60 hover:bg-forest-800/60 hover:text-cream-50")
            }
          >
            {isLive ? <Wifi size={14} /> : <WifiOff size={14} />}
            {isLive ? "实时监测" : "已暂停"}
          </button>
        </div>
      </div>
    </header>
  );
}
