import { Card } from '@/components/ui/card';

interface KPICardProps {
  title: string;
  value: number;
  unit?: string;
  icon?: React.ReactNode;
  trend?: number;
  format?: 'currency' | 'percent' | 'number';
}

export function KPICard({ title, value, unit = '', icon, trend, format = 'number' }: KPICardProps) {
  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return `$${(val / 1000).toFixed(1)}K`;
      case 'percent':
        return `${val.toFixed(2)}%`;
      case 'number':
      default:
        return val.toFixed(2);
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-white to-slate-50 border-slate-200 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 mb-2">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-slate-900">{formatValue(value)}</h3>
            {unit && <span className="text-sm text-slate-500">{unit}</span>}
          </div>
          {trend !== undefined && (
            <p className={`text-xs mt-2 font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend).toFixed(2)}% from last period
            </p>
          )}
        </div>
        {icon && (
          <div className="text-teal-500 opacity-20">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
