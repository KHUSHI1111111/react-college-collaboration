import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Trash2,
  CheckCircle,
  Eye,
  MessageSquare } from
'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
export function ChatModeration() {
  const reports = [
  {
    id: 1,
    reporter: 'Alex Johnson',
    reportedUser: 'John Smith',
    reason: 'Inappropriate language',
    message: 'This is completely unacceptable behavior...',
    context: 'Group: CS-401 General',
    time: '10 mins ago',
    severity: 'medium'
  },
  {
    id: 2,
    reporter: 'System',
    reportedUser: 'Bot Account',
    reason: 'Spam detected',
    message: 'Click here for free grades! http://...',
    context: 'DM to multiple users',
    time: '1 hour ago',
    severity: 'high'
  },
  {
    id: 3,
    reporter: 'Sarah Wilson',
    reportedUser: 'David Lee',
    reason: 'Harassment',
    message: 'Stop messaging me or I will report you.',
    context: 'Direct Message',
    time: '3 hours ago',
    severity: 'high'
  }];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Chat Moderation</h1>
          <p className="text-slate-500">
            Review reported messages and content.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="destructive" className="text-sm px-3 py-1">
            3 High Priority
          </Badge>
          <Badge variant="warning" className="text-sm px-3 py-1">
            5 Medium Priority
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {reports.map((report, index) =>
        <motion.div
          key={report.id}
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

            <Card className="p-6 border-l-4 border-l-red-500">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Report Info */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <span className="font-bold text-slate-900">
                      {report.reason}
                    </span>
                    <span className="text-xs text-slate-400">
                      • {report.time}
                    </span>
                    {report.severity === 'high' &&
                  <Badge variant="destructive" className="ml-2">
                        High Severity
                      </Badge>
                  }
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-2 text-xs text-slate-500">
                      <MessageSquare className="h-3 w-3" />
                      <span>
                        Message from <strong>{report.reportedUser}</strong> in{' '}
                        {report.context}
                      </span>
                    </div>
                    <p className="text-slate-800 italic">"{report.message}"</p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>Reported by:</span>
                    <div className="flex items-center gap-1">
                      <Avatar
                      fallback={report.reporter[0]}
                      size="sm"
                      className="h-5 w-5 text-[10px]" />

                      <span className="font-medium text-slate-700">
                        {report.reporter}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-2 justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                  <Button
                  variant="danger"
                  size="sm"
                  leftIcon={<Trash2 className="h-4 w-4" />}>

                    Delete Msg
                  </Button>
                  <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Eye className="h-4 w-4" />}>

                    View Context
                  </Button>
                  <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<CheckCircle className="h-4 w-4" />}
                  className="text-green-600 hover:text-green-700 hover:bg-green-50">

                    Dismiss
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>);

}