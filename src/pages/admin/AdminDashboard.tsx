import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  MessageSquare,
  Server,
  AlertTriangle,
  Activity,
  Shield } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/StatsCard';
import { ActivityFeed } from '../../components/ActivityFeed';
export function AdminDashboard() {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Overview</h1>
          <p className="text-slate-500">
            Monitor platform activity and health.
          </p>
        </div>
        <Button variant="outline" leftIcon={<Activity className="h-4 w-4" />}>
          System Health
        </Button>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatsCard
          title="Total Users"
          value="2,458"
          trend="+124 this week"
          trendUp={true}
          icon={Users}
          color="primary" />

        <StatsCard
          title="Active Chats"
          value="843"
          trend="+5% activity"
          trendUp={true}
          icon={MessageSquare}
          color="secondary" />

        <StatsCard
          title="Server Load"
          value="34%"
          trend="Stable"
          trendUp={true}
          icon={Server}
          color="green" />

        <StatsCard
          title="Reports"
          value="12"
          trend="+2 new"
          trendUp={false}
          icon={AlertTriangle}
          color="orange" />

      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area (Placeholder) */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="p-6 h-full min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-900">User Activity</h3>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="bg-slate-50">
                  Daily
                </Button>
                <Button variant="ghost" size="sm">
                  Weekly
                </Button>
                <Button variant="ghost" size="sm">
                  Monthly
                </Button>
              </div>
            </div>

            {/* Mock Chart Visual */}
            <div className="flex-1 flex items-end justify-between gap-2 px-4 pb-4 border-b border-slate-100">
              {[40, 65, 45, 80, 55, 70, 90, 60, 75, 50, 85, 95].map((h, i) =>
              <div
                key={i}
                className="w-full bg-primary-100 rounded-t-lg relative group">

                  <motion.div
                  initial={{
                    height: 0
                  }}
                  animate={{
                    height: `${h}%`
                  }}
                  transition={{
                    duration: 1,
                    delay: i * 0.05
                  }}
                  className="absolute bottom-0 w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg group-hover:from-primary-700 group-hover:to-primary-500 transition-colors" />

                </div>
              )}
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-4 px-2">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </Card>
        </motion.div>

        {/* System Alerts */}
        <motion.div variants={item} className="space-y-6">
          <Card className="p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary-600" />
              Moderation Queue
            </h3>
            <div className="space-y-4">
              {[
              {
                type: 'Report',
                user: 'User #4829',
                reason: 'Inappropriate content',
                time: '10m ago'
              },
              {
                type: 'Flag',
                user: 'Group Chat A',
                reason: 'Spam detected',
                time: '1h ago'
              },
              {
                type: 'Report',
                user: 'User #1293',
                reason: 'Harassment',
                time: '3h ago'
              }].
              map((alert, i) =>
              <div
                key={i}
                className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">

                  <div className="h-2 w-2 mt-2 rounded-full bg-red-500 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {alert.type}: {alert.user}
                    </p>
                    <p className="text-xs text-slate-500">{alert.reason}</p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {alert.time}
                    </p>
                  </div>
                  <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto text-xs h-7 px-2">

                    Review
                  </Button>
                </div>
              )}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Reports
            </Button>
          </Card>

          <ActivityFeed
            title="System Logs"
            items={[
            {
              id: '1',
              user: {
                name: 'System',
                avatar: ''
              },
              action: 'backup',
              target: 'Database Backup',
              time: '2:00 AM'
            },
            {
              id: '2',
              user: {
                name: 'Admin',
                avatar: ''
              },
              action: 'updated',
              target: 'Security Policy',
              time: 'Yesterday'
            }]
            } />

        </motion.div>
      </div>
    </motion.div>);

}