import React from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  MoreVertical,
  Users,
  MessageSquare,
  FileText } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
export function FacultyClasses() {
  const classes = [
  {
    id: 1,
    name: 'Advanced Web Development',
    code: 'CS-401',
    schedule: 'Mon, Wed 10:00 AM',
    students: 24,
    assignments: 5,
    messages: 12,
    image:
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Software Engineering',
    code: 'CS-450',
    schedule: 'Mon, Wed 1:00 PM',
    students: 28,
    assignments: 3,
    messages: 8,
    image:
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Senior Project Capstone',
    code: 'CS-490',
    schedule: 'Fri 2:00 PM',
    students: 12,
    assignments: 2,
    messages: 24,
    image:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Intro to Programming',
    code: 'CS-101',
    schedule: 'Tue, Thu 9:00 AM',
    students: 45,
    assignments: 8,
    messages: 35,
    image:
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Classes</h1>
          <p className="text-slate-500">Overview of all your active courses.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>
          Create New Class
        </Button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search classes..."
            icon={<Search className="h-4 w-4" />}
            className="border-slate-200" />

        </div>
        <div className="flex-1"></div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            Active
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-400">
            Archived
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {classes.map((cls, index) =>
        <motion.div
          key={cls.id}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1
          }}>

            <Card className="flex flex-col h-full group cursor-pointer border-none shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
                <img
                src={cls.image}
                alt={cls.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />

                <div className="absolute top-4 right-4 z-20">
                  <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-white/20 backdrop-blur-md border-none text-white hover:bg-white/30">

                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4 z-20">
                  <Badge className="bg-primary-500 text-white border-none mb-2">
                    {cls.code}
                  </Badge>
                  <h3 className="text-white font-bold text-xl leading-tight">
                    {cls.name}
                  </h3>
                  <p className="text-slate-200 text-sm mt-1">{cls.schedule}</p>
                </div>
              </div>

              <div className="p-5 grid grid-cols-3 gap-4 divide-x divide-slate-100">
                <div className="text-center">
                  <div className="flex justify-center mb-1 text-primary-600">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="block font-bold text-slate-900">
                    {cls.students}
                  </span>
                  <span className="text-xs text-slate-500">Students</span>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-1 text-orange-500">
                    <FileText className="h-5 w-5" />
                  </div>
                  <span className="block font-bold text-slate-900">
                    {cls.assignments}
                  </span>
                  <span className="text-xs text-slate-500">Assignments</span>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-1 text-green-500">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <span className="block font-bold text-slate-900">
                    {cls.messages}
                  </span>
                  <span className="text-xs text-slate-500">New Msgs</span>
                </div>
              </div>

              <div className="px-5 pb-5 pt-0">
                <Button variant="outline" className="w-full">
                  View Class Details
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>);

}