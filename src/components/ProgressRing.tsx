type ProgressRingProps = {
  value: number;
  max: number;
  size?: number;
};

export function ProgressRing({ value, max, size = 18 }: ProgressRingProps) {
  const stroke = size >= 32 ? 3.5 : 2.5;
  const center = size / 2;
  const radius = center - stroke / 2;
  const circumference = 2 * Math.PI * radius;
  const fraction = max > 0 ? Math.min(value / max, 1) : 0;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle className="ring-track" cx={center} cy={center} r={radius} strokeWidth={stroke} />
      {fraction > 0 ? (
        <circle
          className="ring-fill"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - fraction)}
          transform={`rotate(-90 ${center} ${center})`}
        />
      ) : null}
    </svg>
  );
}
