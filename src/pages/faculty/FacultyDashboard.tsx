import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  MessageSquare,
  BookOpen,
  Bell,
  Plus,
  Calendar } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/StatsCard';
import { ActivityFeed } from '../../components/ActivityFeed';
import { Avatar } from '../../components/ui/Avatar';
export function FacultyDashboard() {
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
        className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Faculty Dashboard
          </h1>
          <p className="text-slate-500">
            Manage your classes, students, and communications.
          </p>
        </div>
        <div className="flex gap-3">
          <Button leftIcon={<Plus className="h-4 w-4" />}>
            New Announcement
          </Button>
          <Button variant="outline" leftIcon={<Calendar className="h-4 w-4" />}>
            Schedule
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatsCard
          title="Total Students"
          value="128"
          trend="+12 this sem"
          trendUp={true}
          icon={Users}
          color="primary" />

        <StatsCard
          title="Active Classes"
          value="4"
          icon={BookOpen}
          color="secondary" />

        <StatsCard
          title="Unread Messages"
          value="8"
          trend="3 urgent"
          trendUp={false}
          icon={MessageSquare}
          color="orange" />

        <StatsCard
          title="Pending Reviews"
          value="15"
          icon={Bell}
          color="green" />

      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Classes */}
        <motion.div variants={item} className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900">My Classes</h3>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>

          {[
          {
            name: 'Advanced Web Development',
            code: 'CS-401',
            students: 24,
            time: 'Mon, Wed 10:00 AM',
            color: 'bg-blue-500'
          },
          {
            name: 'Software Engineering',
            code: 'CS-450',
            students: 28,
            time: 'Mon, Wed 1:00 PM',
            color: 'bg-orange-500'
          },
          {
            name: 'Senior Project Capstone',
            code: 'CS-490',
            students: 12,
            time: 'Fri 2:00 PM',
            color: 'bg-purple-500'
          }].
          map((cls, i) =>
          <Card
            key={i}
            className="p-5 flex items-center gap-4 group cursor-pointer hover:border-primary-200 transition-colors">

              <div
              className={`h-12 w-12 rounded-xl ${cls.color} flex items-center justify-center text-white font-bold shadow-md`}>

                {cls.code.split('-')[1]}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                  {cls.name}
                </h4>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" /> {cls.students} Students
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {cls.time}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                Manage
              </Button>
            </Card>
          )}
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={item}>
          <ActivityFeed
            title="Student Activity"
            items={[
            {
              id: '1',
              user: {
                name: 'Alex Johnson',
                avatar: 'https://i.pravatar.cc/150?u=alex'
              },
              action: 'submitted',
              target: 'Final Project Proposal',
              time: '10 mins ago'
            },
            {
              id: '2',
              user: {
                name: 'Emily Davis',
                avatar: 'https://i.pravatar.cc/150?u=emily'
              },
              action: 'asked',
              target: 'Question in CS-401',
              time: '1 hour ago'
            },
            {
              id: '3',
              user: {
                name: 'Michael Brown',
                avatar: 'https://i.pravatar.cc/150?u=mike'
              },
              action: 'joined',
              target: 'Software Engineering',
              time: '3 hours ago'
            },
            {
              id: '4',
              user: {
                name: 'Sarah Wilson',
                avatar: 'https://i.pravatar.cc/150?u=sarah'
              },
              action: 'commented',
              target: 'Lecture Notes',
              time: 'Yesterday'
            }]
            } />

        </motion.div>
      </div>
    </motion.div>);

}