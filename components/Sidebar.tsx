'use client';

import { Department } from '@/types';
import {
  Users,
  DollarSign,
  TrendingUp,
  Monitor,
  Megaphone,
  Settings,
  ListTodo,
  LayoutDashboard
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Users,
  DollarSign,
  TrendingUp,
  Monitor,
  Megaphone,
  Settings,
};

interface SidebarProps {
  departments: Department[];
  selectedDepartment: string | null;
  onSelectDepartment: (id: string | null) => void;
  view: 'dashboard' | 'tasks';
  onViewChange: (view: 'dashboard' | 'tasks') => void;
}

export default function Sidebar({
  departments,
  selectedDepartment,
  onSelectDepartment,
  view,
  onViewChange,
}: SidebarProps) {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">AI Assistant</h1>
        <p className="text-gray-400 text-sm mt-1">Company Portal</p>
      </div>

      <div className="p-4 border-b border-gray-800">
        <div className="flex gap-2">
          <button
            onClick={() => onViewChange('dashboard')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-colors ${
              view === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <LayoutDashboard size={18} />
            <span className="text-sm">Departments</span>
          </button>
          <button
            onClick={() => onViewChange('tasks')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-colors ${
              view === 'tasks'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <ListTodo size={18} />
            <span className="text-sm">Tasks</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {departments.map((dept) => {
            const Icon = iconMap[dept.icon];
            return (
              <button
                key={dept.id}
                onClick={() => onSelectDepartment(dept.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                  selectedDepartment === dept.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className={`p-2 rounded-lg ${selectedDepartment === dept.id ? 'bg-blue-500' : dept.color}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">{dept.name}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-500 text-center">
          v1.0.0 • Enterprise Edition
        </div>
      </div>
    </div>
  );
}
