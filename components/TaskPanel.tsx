'use client';

import { Task } from '@/types';
import { Clock, AlertCircle, CheckCircle2, PlayCircle, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';

interface TaskPanelProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-gray-100 text-gray-700', icon: Clock },
  in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-700', icon: PlayCircle },
  needs_review: { label: 'Needs Review', color: 'bg-yellow-100 text-yellow-700', icon: AlertCircle },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
};

const priorityConfig = {
  low: { label: 'Low', color: 'text-gray-600' },
  medium: { label: 'Medium', color: 'text-blue-600' },
  high: { label: 'High', color: 'text-orange-600' },
  urgent: { label: 'Urgent', color: 'text-red-600' },
};

export default function TaskPanel({ tasks, onTaskClick }: TaskPanelProps) {
  const needsReviewTasks = tasks.filter((t) => t.status === 'needs_review');
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress');
  const pendingTasks = tasks.filter((t) => t.status === 'pending');
  const completedTasks = tasks.filter((t) => t.status === 'completed');

  const renderTaskSection = (title: string, taskList: Task[], defaultMessage: string) => (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        {title}
        <span className="text-sm font-normal text-gray-500">({taskList.length})</span>
      </h3>
      {taskList.length === 0 ? (
        <p className="text-gray-500 text-sm italic">{defaultMessage}</p>
      ) : (
        <div className="space-y-3">
          {taskList.map((task) => {
            const StatusIcon = statusConfig[task.status].icon;
            return (
              <button
                key={task.id}
                onClick={() => onTaskClick(task)}
                className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900">{task.title}</h4>
                      {task.recurring?.enabled && (
                        <span title="Recurring task">
                          <RefreshCw size={14} className="text-blue-600" />
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${statusConfig[task.status].color}`}>
                        <StatusIcon size={12} />
                        {statusConfig[task.status].label}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityConfig[task.priority].color} bg-gray-100`}>
                        {priorityConfig[task.priority].label}
                      </span>
                      {task.dueDate && (
                        <span className="text-xs text-gray-600">
                          Due: {format(task.dueDate, 'MMM dd')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div className="p-6 bg-white h-full overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Task Management</h2>
        <p className="text-gray-600 mt-1">Background tasks and recurring workflows</p>
      </div>

      {renderTaskSection('Needs Review', needsReviewTasks, 'No tasks require review')}
      {renderTaskSection('In Progress', inProgressTasks, 'No tasks in progress')}
      {renderTaskSection('Pending', pendingTasks, 'No pending tasks')}
      {renderTaskSection('Recently Completed', completedTasks, 'No completed tasks')}
    </div>
  );
}
