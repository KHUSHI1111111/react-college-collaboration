import React, { useState } from 'react';
import {
  User,
  Shield,
  Ban,
  CheckCircle,
  MoreHorizontal,
  Filter } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/ui/Modal';
export function UserManagement() {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const users = [
  {
    id: 1,
    name: 'Alex Johnson',
    email: 'alex.j@uni.edu',
    role: 'student',
    status: 'active',
    joined: 'Sep 2023'
  },
  {
    id: 2,
    name: 'Prof. Sarah Wilson',
    email: 's.wilson@uni.edu',
    role: 'faculty',
    status: 'active',
    joined: 'Aug 2021'
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@uni.edu',
    role: 'admin',
    status: 'active',
    joined: 'Jan 2020'
  },
  {
    id: 4,
    name: 'John Smith',
    email: 'j.smith@uni.edu',
    role: 'student',
    status: 'suspended',
    joined: 'Sep 2023'
  },
  {
    id: 5,
    name: 'Emily Davis',
    email: 'e.davis@uni.edu',
    role: 'student',
    status: 'active',
    joined: 'Sep 2023'
  },
  {
    id: 6,
    name: 'Dr. Michael Chen',
    email: 'm.chen@uni.edu',
    role: 'faculty',
    status: 'active',
    joined: 'Aug 2022'
  }];

  const handleAction = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };
  const columns = [
  {
    key: 'name',
    header: 'User',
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
    key: 'role',
    header: 'Role',
    render: (item: any) =>
    <div className="flex items-center gap-2">
          {item.role === 'admin' &&
      <Shield className="h-3 w-3 text-purple-500" />
      }
          {item.role === 'faculty' &&
      <User className="h-3 w-3 text-blue-500" />
      }
          <span className="capitalize text-sm">{item.role}</span>
        </div>,

    sortable: true
  },
  {
    key: 'status',
    header: 'Status',
    render: (item: any) =>
    <Badge
      variant={item.status === 'active' ? 'success' : 'destructive'}
      className="capitalize">

          {item.status}
        </Badge>,

    sortable: true
  },
  {
    key: 'joined',
    header: 'Joined',
    sortable: true
  },
  {
    key: 'actions',
    header: '',
    render: (item: any) =>
    <Button
      variant="ghost"
      size="icon"
      className="text-slate-400 hover:text-slate-600"
      onClick={(e) => {
        e.stopPropagation();
        handleAction(item);
      }}>

          <MoreHorizontal className="h-4 w-4" />
        </Button>

  }];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500">
            Manage access and roles for all platform users.
          </p>
        </div>
        <Button leftIcon={<User className="h-4 w-4" />}>Add User</Button>
      </div>

      <DataTable
        data={users}
        columns={columns}
        searchKey="name"
        actions={
        <div className="flex gap-2">
            <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
              Filter
            </Button>
            <Button variant="outline">Export</Button>
          </div>
        } />


      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedUser ? `Manage ${selectedUser.name}` : 'Manage User'}
        description="Update user status and permissions."
        footer={
        <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button>Save Changes</Button>
          </>
        }>

        <div className="space-y-4">
          <Select
            label="Role"
            value={selectedUser?.role || 'student'}
            onChange={() => {}}
            options={[
            {
              value: 'student',
              label: 'Student'
            },
            {
              value: 'faculty',
              label: 'Faculty'
            },
            {
              value: 'admin',
              label: 'Admin'
            }]
            } />

          <Select
            label="Status"
            value={selectedUser?.status || 'active'}
            onChange={() => {}}
            options={[
            {
              value: 'active',
              label: 'Active'
            },
            {
              value: 'suspended',
              label: 'Suspended'
            },
            {
              value: 'inactive',
              label: 'Inactive'
            }]
            } />


          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-sm font-medium text-slate-900 mb-2">
              Danger Zone
            </h4>
            <div className="flex gap-3">
              <Button
                variant="danger"
                size="sm"
                leftIcon={<Ban className="h-4 w-4" />}>

                Suspend User
              </Button>
              <Button variant="outline" size="sm">
                Reset Password
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>);

}