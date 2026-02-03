import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  ChevronLeft,
  ChevronRight } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';
export function StudentSchedule() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const times = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM'];

  const scheduleItems = [
  {
    id: 1,
    name: 'Advanced Web Dev',
    code: 'CS-401',
    day: 'Mon',
    time: '10:00 AM',
    duration: 2,
    room: 'Lab 302',
    color: 'bg-blue-100 text-blue-700 border-blue-200'
  },
  {
    id: 2,
    name: 'Software Eng',
    code: 'CS-450',
    day: 'Mon',
    time: '1:00 PM',
    duration: 1.5,
    room: 'Room 105',
    color: 'bg-orange-100 text-orange-700 border-orange-200'
  },
  {
    id: 3,
    name: 'UI/UX Design',
    code: 'DS-202',
    day: 'Tue',
    time: '2:00 PM',
    duration: 2,
    room: 'Studio A',
    color: 'bg-purple-100 text-purple-700 border-purple-200'
  },
  {
    id: 4,
    name: 'Advanced Web Dev',
    code: 'CS-401',
    day: 'Wed',
    time: '10:00 AM',
    duration: 2,
    room: 'Lab 302',
    color: 'bg-blue-100 text-blue-700 border-blue-200'
  },
  {
    id: 5,
    name: 'Software Eng',
    code: 'CS-450',
    day: 'Wed',
    time: '1:00 PM',
    duration: 1.5,
    room: 'Room 105',
    color: 'bg-orange-100 text-orange-700 border-orange-200'
  },
  {
    id: 6,
    name: 'UI/UX Design',
    code: 'DS-202',
    day: 'Thu',
    time: '2:00 PM',
    duration: 2,
    room: 'Studio A',
    color: 'bg-purple-100 text-purple-700 border-purple-200'
  },
  {
    id: 7,
    name: 'Database Mgmt',
    code: 'CS-305',
    day: 'Fri',
    time: '9:00 AM',
    duration: 3,
    room: 'Lab 201',
    color: 'bg-emerald-100 text-emerald-700 border-emerald-200'
  }];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Weekly Schedule</h1>
          <p className="text-slate-500">October 23 - October 29, 2023</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-2">This Week</span>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="p-6 overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header */}
          <div className="grid grid-cols-6 mb-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Time
            </div>
            {days.map((day) =>
            <div key={day} className="text-center">
                <span className="text-sm font-bold text-slate-700">{day}</span>
              </div>
            )}
          </div>

          {/* Grid */}
          <div className="relative grid grid-cols-6 gap-4">
            {/* Time Column */}
            <div className="space-y-12 pt-2">
              {times.map((time) =>
              <div
                key={time}
                className="text-xs text-slate-400 font-medium h-8">

                  {time}
                </div>
              )}
            </div>

            {/* Days Columns */}
            {days.map((day) =>
            <div
              key={day}
              className="relative border-l border-slate-100 min-h-[500px]">

                {/* Horizontal Guidelines */}
                {times.map((_, i) =>
              <div
                key={i}
                className="absolute w-full border-t border-slate-50"
                style={{
                  top: `${i * 80 + 10}px`
                }} />

              )}

                {/* Schedule Items */}
                {scheduleItems.
              filter((item) => item.day === day).
              map((item) => {
                // Calculate position based on time
                const startHour = parseInt(item.time.split(':')[0]);
                const isPM = item.time.includes('PM');
                const normalizedHour =
                (startHour === 12 ? 0 : startHour) + (
                isPM && startHour !== 12 ? 12 : 0);
                const startOffset = (normalizedHour - 9) * 80 + 10; // 9 AM start, 80px per hour
                return (
                  <motion.div
                    key={item.id}
                    initial={{
                      opacity: 0,
                      scale: 0.9
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1
                    }}
                    whileHover={{
                      scale: 1.02,
                      zIndex: 10
                    }}
                    className={cn(
                      'absolute w-[95%] left-[2.5%] rounded-xl p-3 border shadow-sm cursor-pointer transition-all',
                      item.color
                    )}
                    style={{
                      top: `${startOffset}px`,
                      height: `${item.duration * 80 - 8}px`
                    }}>

                        <div className="flex flex-col h-full justify-between">
                          <div>
                            <div className="text-xs font-bold opacity-70 mb-0.5">
                              {item.code}
                            </div>
                            <div className="text-sm font-bold leading-tight">
                              {item.name}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-xs opacity-80">
                            <MapPin className="h-3 w-3" />
                            {item.room}
                          </div>
                        </div>
                      </motion.div>);

              })}
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>);

}