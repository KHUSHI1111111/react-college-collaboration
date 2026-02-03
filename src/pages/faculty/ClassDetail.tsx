import React, { useState, Component } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  MessageSquare,
  FileText,
  Settings,
  Plus,
  Search,
  MoreHorizontal } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Tabs';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
export function ClassDetail() {
  const [activeTab, setActiveTab] = useState('students');
  const students = [
  {
    id: 1,
    name: 'Alex Johnson',
    email: 'alex.j@uni.edu',
    status: 'active',
    grade: 'A'
  },
  {
    id: 2,
    name: 'Emily Davis',
    email: 'emily.d@uni.edu',
    status: 'active',
    grade: 'B+'
  },
  {
    id: 3,
    name: 'Michael Brown',
    email: 'm.brown@uni.edu',
    status: 'warning',
    grade: 'C'
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    email: 's.wilson@uni.edu',
    status: 'active',
    grade: 'A-'
  },
  {
    id: 5,
    name: 'David Lee',
    email: 'd.lee@uni.edu',
    status: 'inactive',
    grade: 'F'
  }];

  const columns = [
  {
    key: 'name',
    header: 'Student',
    render: (item: any) =>
    <div className="flex items-center gap-3">
          <Avatar fallback={item.name.substring(0, 2)} size="sm" />
          <div>
            <p className="font-medium text-slate-900">{item.name}</p>
            <p className="text-xs text-slate-500">{item.email}</p>
          </div>
        </div>,

    sortable: true
  },
  {
    key: 'status',
    header: 'Status',
    render: (item: any) =>
    <Badge
      variant={
      item.status === 'active' ?
      'success' :
      item.status === 'warning' ?
      'warning' :
      'destructive'
      }
      className="capitalize">

          {item.status}
        </Badge>,

    sortable: true
  },
  {
    key: 'grade',
    header: 'Current Grade',
    render: (item: any) =>
    <span className="font-bold text-slate-700">{item.grade}</span>,

    sortable: true
  },
  {
    key: 'actions',
    header: '',
    render: () =>
    <Button variant="ghost" size="icon" className="text-slate-400">
          <MoreHorizontal className="h-4 w-4" />
        </Button>

  }];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative h-48 rounded-3xl overflow-hidden shadow-lg shadow-primary-900/20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-primary-700" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/50 to-transparent">
          <div className="flex justify-between items-end">
            <div>
              <Badge className="bg-white/20 text-white border-none backdrop-blur-md mb-2">
                CS-401
              </Badge>
              <h1 className="text-3xl font-bold text-white">
                Advanced Web Development
              </h1>
              <p className="text-primary-100 mt-1">
                Mon, Wed 10:00 AM • Room 302
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-md">

                <Settings className="h-4 w-4 mr-2" /> Settings
              </Button>
              <Button className="bg-white text-primary-700 hover:bg-primary-50">
                <MessageSquare className="h-4 w-4 mr-2" /> Class Chat
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
          {
            id: 'students',
            label: 'Students',
            count: 24
          },
          {
            id: 'assignments',
            label: 'Assignments',
            count: 5
          },
          {
            id: 'resources',
            label: 'Resources',
            count: 12
          }]
          }
          className="w-full sm:w-auto" />

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />

          </div>
          <Button size="icon" variant="outline" className="shrink-0">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.2
        }}>

        {activeTab === 'students' &&
        <DataTable data={students} columns={columns} searchable={false} />
        }
        {activeTab === 'assignments' &&
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5].map((i) =>
          <Card
            key={i}
            className="p-5 flex flex-col gap-3 group cursor-pointer hover:border-primary-200">

                <div className="flex justify-between items-start">
                  <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                    <FileText className="h-6 w-6" />
                  </div>
                  <Badge variant={i === 1 ? 'default' : 'secondary'}>
                    {i === 1 ? 'Due Soon' : 'Active'}
                  </Badge>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                    Assignment {i}: React Components
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Due Oct {20 + i}, 11:59 PM
                  </p>
                </div>
                <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center text-sm">
                  <span className="text-slate-600">18/24 Submitted</span>
                  <Button variant="ghost" size="sm" className="h-8">
                    View
                  </Button>
                </div>
              </Card>
          )}
          </div>
        }
      </motion.div>
    </div>);

}