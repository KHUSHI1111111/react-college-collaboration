import React from 'react';
import { Card } from './ui/Card';
import { Avatar } from './ui/Avatar';
interface ActivityItem {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  action: string;
  target: string;
  time: string;
}
interface ActivityFeedProps {
  items: ActivityItem[];
}
export function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <Card className="p-6 h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
      <div className="space-y-6">
        {items.map((item, index) =>
        <div key={item.id} className="flex gap-4 relative">
            {index !== items.length - 1 &&
          <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-slate-100" />
          }
            <Avatar
            src={item.user.avatar}
            fallback={item.user.name}
            size="md" />

            <div>
              <p className="text-sm text-slate-900">
                <span className="font-semibold">{item.user.name}</span>{' '}
                {item.action}{' '}
                <span className="font-medium text-primary-600">
                  {item.target}
                </span>
              </p>
              <p className="text-xs text-slate-400 mt-1">{item.time}</p>
            </div>
          </div>
        )}
      </div>
    </Card>);

}