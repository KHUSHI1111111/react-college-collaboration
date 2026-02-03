import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  MessageSquare,
  FileText,
  Clock,
  MoreHorizontal } from
'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatsCard } from '../components/StatsCard';
import { ActivityFeed } from '../components/ActivityFeed';
import { Avatar } from '../components/ui/Avatar';
export function StudentDashboard() {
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

      {/* Welcome Section */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card className="md:col-span-2 p-8 bg-gradient-to-r from-primary-600 to-secondary-600 text-white border-none shadow-lg shadow-primary-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <BookOpen className="h-32 w-32" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Welcome back, Alex!</h2>
            <p className="text-primary-100 mb-6 max-w-md">
              You have 2 upcoming assignments due this week and 1 new class
              announcement.
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20">

                View Schedule
              </Button>
              <Button
                variant="secondary"
                className="bg-white text-primary-700 border-transparent hover:bg-primary-50">

                Check Assignments
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6 flex flex-col justify-center items-center text-center">
          <div className="h-16 w-16 bg-primary-50 rounded-full flex items-center justify-center mb-4 text-primary-600">
            <Clock className="h-8 w-8" />
          </div>
          <h3 className="font-bold text-slate-900">Next Class</h3>
          <p className="text-lg font-semibold text-primary-600 mt-1">
            Computer Science 101
          </p>
          <p className="text-slate-500 text-sm mb-4">
            Starts in 45 minutes • Room 302
          </p>
          <Button variant="outline" size="sm" className="w-full">
            Join Online
          </Button>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatsCard
          title="Total Classes"
          value="6"
          icon={BookOpen}
          color="primary" />

        <StatsCard
          title="Assignments"
          value="12"
          trend="-2 due soon"
          trendUp={false}
          icon={FileText}
          color="secondary" />

        <StatsCard
          title="Attendance"
          value="94%"
          trend="+2.5%"
          trendUp={true}
          icon={Calendar}
          color="green" />

        <StatsCard
          title="Unread Msgs"
          value="3"
          icon={MessageSquare}
          color="orange" />

      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Classes List */}
        <motion.div variants={item} className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900">My Classes</h3>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>

          {[1, 2, 3].map((i) =>
          <Card
            key={i}
            className="p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center group cursor-pointer">

              <div className="h-16 w-16 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden">
                <img
                src={`https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80`}
                alt="Class"
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />

              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                      Advanced Web Development
                    </h4>
                    <p className="text-sm text-slate-500">
                      Prof. Sarah Wilson • Mon, Wed 10:00 AM
                    </p>
                  </div>
                  <Button
                  variant="ghost"
                  size="icon"
                  className="text-slate-400">

                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </div>
                <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-600">
                  <span className="bg-green-50 text-green-700 px-2 py-1 rounded-md">
                    Active
                  </span>
                  <span>24 Students</span>
                  <span>3 Assignments</span>
                </div>
              </div>
            </Card>
          )}
        </motion.div>

        {/* Activity Feed */}
        <motion.div variants={item}>
          <ActivityFeed
            items={[
            {
              id: '1',
              user: {
                name: 'Prof. Wilson',
                avatar: 'https://i.pravatar.cc/150?u=1'
              },
              action: 'posted',
              target: 'New Assignment',
              time: '2 hours ago'
            },
            {
              id: '2',
              user: {
                name: 'Design Club',
                avatar: 'https://i.pravatar.cc/150?u=2'
              },
              action: 'scheduled',
              target: 'Weekly Meeting',
              time: '5 hours ago'
            },
            {
              id: '3',
              user: {
                name: 'Campus Admin',
                avatar: 'https://i.pravatar.cc/150?u=3'
              },
              action: 'announced',
              target: 'Holiday Schedule',
              time: '1 day ago'
            },
            {
              id: '4',
              user: {
                name: 'Library',
                avatar: 'https://i.pravatar.cc/150?u=4'
              },
              action: 'reminded',
              target: 'Book Return',
              time: '2 days ago'
            }]
            } />

        </motion.div>
      </div>
    </motion.div>);

}