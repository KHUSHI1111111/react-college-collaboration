import React from 'react';
import { Card } from './ui/Card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '../lib/utils';
interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: React.ElementType;
  color?: 'primary' | 'secondary' | 'green' | 'orange';
}
export function StatsCard({
  title,
  value,
  trend,
  trendUp,
  icon: Icon,
  color = 'primary'
}: StatsCardProps) {
  const colorStyles = {
    primary: 'bg-primary-50 text-primary-600',
    secondary: 'bg-secondary-50 text-secondary-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600'
  };
  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div className={cn('p-3 rounded-xl', colorStyles[color])}>
          <Icon className="h-6 w-6" />
        </div>
        {trend &&
        <div
          className={cn(
            'flex items-center text-xs font-medium px-2 py-1 rounded-full',
            trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
          )}>

            {trendUp ?
          <ArrowUpRight className="h-3 w-3 mr-1" /> :

          <ArrowDownRight className="h-3 w-3 mr-1" />
          }
            {trend}
          </div>
        }
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </Card>);

}