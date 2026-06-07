import { useMemo } from "react";
import { SensorConfig, SensorStatus } from "@/types/sensor";
import { statusColor } from "@/utils/sensor";

interface GaugeProps {
  value: number;
  config: SensorConfig;
  status: SensorStatus;
  size?: number;
}

export default function Gauge({ value, config, status, size = 140 }: GaugeProps) {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const angleStart = 135;
  const angleEnd = 405;
  const totalAngle = angleEnd - angleStart;

  const pct = useMemo(() => {
    const clamped = Math.max(config.min, Math.min(config.max, value));
    return (clamped - config.min) / (config.max - config.min);
  }, [value, config]);

  const dashOffset = circumference * (1 - (pct * totalAngle) / 360);

  const color = statusColor(status);

  const normalStartPct = (config.normalMin - config.min) / (config.max - config.min);
  const normalEndPct = (config.normalMax - config.min) / (config.max - config.min);

  function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
    const a = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  }

  const cx = size / 2;
  const cy = size / 2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          <linearGradient id={`gauge-bg-${config.type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#234d38" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1a3a2a" stopOpacity="0.3" />
          </linearGradient>
          <filter id={`glow-${config.type}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={describeArc(cx, cy, radius, angleStart, angleEnd)}
          fill="none"
          stroke={`url(#gauge-bg-${config.type})`}
          strokeWidth={stroke}
          strokeLinecap="round"
        />

        <path
          d={describeArc(
            cx,
            cy,
            radius,
            angleStart + normalStartPct * totalAngle,
            angleStart + normalEndPct * totalAngle,
          )}
          fill="none"
          stroke="#10b981"
          strokeOpacity={0.25}
          strokeWidth={stroke}
          strokeLinecap="round"
        />

        <path
          d={describeArc(cx, cy, radius, angleStart, angleStart + pct * totalAngle)}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          filter={status !== "normal" ? `url(#glow-${config.type})` : undefined}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: dashOffset,
            transition: "stroke-dashoffset 0.9s cubic-bezier(.2,.9,.2,1), stroke 0.4s",
            transform: "rotate(0deg)",
            transformOrigin: "center",
          }}
        />

        {(() => {
          const dotAngle = angleStart + pct * totalAngle;
          const pos = polarToCartesian(cx, cy, radius, dotAngle);
          return (
            <circle
              cx={pos.x}
              cy={pos.y}
              r={status === "normal" ? 5 : 7}
              fill={color}
              filter={`url(#glow-${config.type})`}
              style={{ transition: "cx 0.9s cubic-bezier(.2,.9,.2,1), cy 0.9s cubic-bezier(.2,.9,.2,1)" }}
            />
          );
        })()}
      </svg>
    </div>
  );
}
