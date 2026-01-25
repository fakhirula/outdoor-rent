interface StatsCardProps {
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatsCard({ label, value, trend, className = "" }: StatsCardProps) {
  return (
    <div className={`card bg-base-100 shadow-lg border border-base-300 hover:shadow-xl transition-shadow ${className}`}>
      <div className="card-body p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-base-content/60 mb-2">{label}</p>
            <p className="text-3xl font-bold text-base-content">{value}</p>
            {trend && (
              <div className={`flex items-center gap-1 mt-2 text-sm ${trend.isPositive ? 'text-success' : 'text-error'}`}>
                <span>{trend.isPositive ? '↑' : '↓'}</span>
                <span>{Math.abs(trend.value)}%</span>
                <span className="text-base-content/50">vs bulan lalu</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
