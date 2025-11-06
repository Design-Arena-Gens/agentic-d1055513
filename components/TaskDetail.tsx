'use client';

import { Task } from '@/types';
import { X, Calendar, User, RefreshCw, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface TaskDetailProps {
  task: Task;
  onClose: () => void;
}

export default function TaskDetail({ task, onClose }: TaskDetailProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Task Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{task.title}</h3>
            <p className="text-gray-700">{task.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Status</div>
              <div className="font-semibold text-gray-900 capitalize">
                {task.status.replace('_', ' ')}
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Priority</div>
              <div className="font-semibold text-gray-900 capitalize">{task.priority}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <Calendar size={20} className="text-gray-500" />
              <div>
                <div className="text-sm text-gray-600">Created</div>
                <div className="font-medium">{format(task.createdAt, 'PPP')}</div>
              </div>
            </div>

            {task.dueDate && (
              <div className="flex items-center gap-3 text-gray-700">
                <Clock size={20} className="text-gray-500" />
                <div>
                  <div className="text-sm text-gray-600">Due Date</div>
                  <div className="font-medium">{format(task.dueDate, 'PPP')}</div>
                </div>
              </div>
            )}

            {task.assignedTo && (
              <div className="flex items-center gap-3 text-gray-700">
                <User size={20} className="text-gray-500" />
                <div>
                  <div className="text-sm text-gray-600">Assigned To</div>
                  <div className="font-medium">{task.assignedTo}</div>
                </div>
              </div>
            )}

            {task.recurring?.enabled && (
              <div className="flex items-center gap-3 text-gray-700">
                <RefreshCw size={20} className="text-gray-500" />
                <div>
                  <div className="text-sm text-gray-600">Recurring Schedule</div>
                  <div className="font-medium capitalize">
                    {task.recurring.frequency}
                    {task.recurring.nextRun && (
                      <span className="text-sm text-gray-600 ml-2">
                        (Next: {format(task.recurring.nextRun, 'MMM dd, yyyy')})
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Actions</h4>
            <div className="flex gap-3">
              {task.status === 'needs_review' && (
                <>
                  <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    Approve
                  </button>
                  <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    Reject
                  </button>
                </>
              )}
              {task.status === 'pending' && (
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Start Task
                </button>
              )}
              {task.status === 'in_progress' && (
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Mark Complete
                </button>
              )}
              {task.status === 'completed' && (
                <button className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  Archive
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
