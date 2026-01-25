interface BarChartProps {
  data: Array<{ label: string; value: number; color?: string }>;
  title?: string;
  className?: string;
}

export function BarChart({ data, title, className = "" }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className={`card bg-base-100 shadow-lg border border-base-300 ${className}`}>
      <div className="card-body">
        {title && <h3 className="card-title text-lg mb-4">{title}</h3>}
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{item.label}</span>
                <span className="text-base-content/70">{item.value}</span>
              </div>
              <div className="w-full bg-base-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color || 'bg-primary'}`}
                  style={{ width: `${(item.value / maxValue) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
