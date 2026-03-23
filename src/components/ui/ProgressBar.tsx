interface ProgressBarProps {
  value: number;
  color?: string;
  height?: string;
  className?: string;
}

export default function ProgressBar({ value, color = '#4B84FF', height = 'h-1.5', className = '' }: ProgressBarProps) {
  return (
    <div className={`w-full rounded-full overflow-hidden ${height} ${className}`}
      style={{ background: 'var(--border-dim)' }}>
      <div className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }} />
    </div>
  );
}
