import React from 'react';
import { Shield, User } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
interface Member {
  id: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'moderator' | 'member';
  status: 'online' | 'offline' | 'busy';
}
interface MemberListProps {
  members: Member[];
}
export function MemberList({ members }: MemberListProps) {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
        Members ({members.length})
      </h4>
      <div className="space-y-2">
        {members.map((member) =>
        <div
          key={member.id}
          className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-slate-50 transition-colors">

            <div className="flex items-center gap-3">
              <Avatar
              src={member.avatar}
              fallback={member.name}
              status={member.status}
              size="sm" />

              <div>
                <p className="text-sm font-medium text-slate-900">
                  {member.name}
                </p>
                <p className="text-xs text-slate-500 capitalize">
                  {member.role}
                </p>
              </div>
            </div>
            {member.role === 'admin' &&
          <Shield className="h-4 w-4 text-primary-500" />
          }
          </div>
        )}
      </div>
    </div>);

}