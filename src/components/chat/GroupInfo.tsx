import React from 'react';
import { motion } from 'framer-motion';
import { X, Users, FileText, Bell, LogOut, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { Card } from '../ui/Card';
interface GroupInfoProps {
  isOpen: boolean;
  onClose: () => void;
  group: {
    name: string;
    description: string;
    avatar: string;
    members: number;
    files: number;
    isAdmin?: boolean;
  };
}
export function GroupInfo({ isOpen, onClose, group }: GroupInfoProps) {
  if (!isOpen) return null;
  return (
    <motion.div
      initial={{
        x: '100%'
      }}
      animate={{
        x: 0
      }}
      exit={{
        x: '100%'
      }}
      transition={{
        type: 'spring',
        damping: 25,
        stiffness: 200
      }}
      className="w-80 border-l border-slate-100 bg-white h-full flex flex-col shadow-xl absolute right-0 top-0 z-20">

      {/* Header */}
      <div className="h-16 px-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-bold text-slate-900">Group Info</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5 text-slate-400" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {/* Group Profile */}
        <div className="flex flex-col items-center text-center">
          <Avatar
            src={group.avatar}
            fallback={group.name}
            size="xl"
            className="mb-3 h-24 w-24" />

          <h2 className="text-xl font-bold text-slate-900">{group.name}</h2>
          <p className="text-sm text-slate-500 mt-1">{group.description}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-3 text-center bg-slate-50 border-none shadow-none">
            <Users className="h-5 w-5 mx-auto text-primary-500 mb-1" />
            <span className="block font-bold text-slate-900">
              {group.members}
            </span>
            <span className="text-xs text-slate-500">Members</span>
          </Card>
          <Card className="p-3 text-center bg-slate-50 border-none shadow-none">
            <FileText className="h-5 w-5 mx-auto text-secondary-500 mb-1" />
            <span className="block font-bold text-slate-900">
              {group.files}
            </span>
            <span className="text-xs text-slate-500">Files</span>
          </Card>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-600">

            <Bell className="h-4 w-4 mr-3" /> Mute Notifications
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-600">

            <Users className="h-4 w-4 mr-3" /> View Members
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-600">

            <FileText className="h-4 w-4 mr-3" /> Shared Files
          </Button>
          {group.isAdmin &&
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-600">

              <Shield className="h-4 w-4 mr-3" /> Group Settings
            </Button>
          }
        </div>

        {/* Danger Zone */}
        <div className="pt-4 border-t border-slate-100">
          <Button
            variant="danger"
            className="w-full justify-start bg-red-50 hover:bg-red-100 text-red-600">

            <LogOut className="h-4 w-4 mr-3" /> Leave Group
          </Button>
        </div>
      </div>
    </motion.div>);

}