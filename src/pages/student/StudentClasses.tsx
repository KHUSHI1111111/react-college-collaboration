import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Users,
  Clock,
  ArrowRight,
  MoreHorizontal } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
export function StudentClasses() {
  const classes = [
  {
    id: 1,
    name: 'Advanced Web Development',
    code: 'CS-401',
    professor: 'Dr. Sarah Wilson',
    schedule: 'Mon, Wed 10:00 AM',
    students: 24,
    color: 'bg-blue-500',
    image:
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'UI/UX Design Principles',
    code: 'DS-202',
    professor: 'Prof. Michael Chen',
    schedule: 'Tue, Thu 2:00 PM',
    students: 18,
    color: 'bg-purple-500',
    image:
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Database Management',
    code: 'CS-305',
    professor: 'Dr. Emily Davis',
    schedule: 'Fri 9:00 AM',
    students: 32,
    color: 'bg-emerald-500',
    image:
    'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Software Engineering',
    code: 'CS-450',
    professor: 'Prof. James Wilson',
    schedule: 'Mon, Wed 1:00 PM',
    students: 28,
    color: 'bg-orange-500',
    image:
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }];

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
          <h1 className="text-2xl font-bold text-slate-900">My Classes</h1>
          <p className="text-slate-500">
            You are enrolled in {classes.length} courses this semester
          </p>
        </div>
        <Button variant="outline" leftIcon={<BookOpen className="h-4 w-4" />}>
          Course Catalog
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) =>
        <motion.div key={cls.id} variants={item}>
            <Card className="h-full flex flex-col group cursor-pointer border-none shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300">
              {/* Cover Image */}
              <div className="relative h-40 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img
                src={cls.image}
                alt={cls.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute bottom-4 left-4 z-20">
                  <Badge className="bg-white/20 backdrop-blur-md text-white border-none mb-2">
                    {cls.code}
                  </Badge>
                  <h3 className="text-white font-bold text-lg leading-tight">
                    {cls.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar fallback={cls.professor[0]} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {cls.professor}
                    </p>
                    <p className="text-xs text-slate-500">Instructor</p>
                  </div>
                </div>

                <div className="space-y-2 mb-6 flex-1">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span>{cls.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="h-4 w-4 text-slate-400" />
                    <span>{cls.students} Students</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <Button className="flex-1" size="sm">
                    Go to Class
                  </Button>
                  <Button
                  variant="ghost"
                  size="icon"
                  className="text-slate-400">

                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </motion.div>);

}