'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Chat from '@/components/Chat';
import DepartmentTools from '@/components/DepartmentTools';
import TaskPanel from '@/components/TaskPanel';
import TaskDetail from '@/components/TaskDetail';
import ToolView from '@/components/ToolView';
import { departments } from '@/lib/departments';
import { mockTasks, mockMessages } from '@/lib/mockData';
import { Task } from '@/types';
import { MessageSquare } from 'lucide-react';

type View = 'dashboard' | 'tasks';
type ContentView = 'tools' | 'chat' | 'tool-detail';

export default function Home() {
  const [view, setView] = useState<View>('dashboard');
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [contentView, setContentView] = useState<ContentView>('tools');
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const department = departments.find((d) => d.id === selectedDepartment);

  const handleDepartmentSelect = (deptId: string | null) => {
    setSelectedDepartment(deptId);
    setContentView('tools');
    setSelectedTool(null);
  };

  const handleToolSelect = (toolId: string) => {
    setSelectedTool(toolId);
    setContentView('tool-detail');
  };

  const handleBackToTools = () => {
    setContentView('tools');
    setSelectedTool(null);
  };

  const departmentTasks = selectedDepartment
    ? mockTasks.filter((t) => t.departmentId === selectedDepartment)
    : mockTasks;

  const departmentMessages = selectedDepartment
    ? mockMessages.filter((m) => m.departmentId === selectedDepartment)
    : [];

  const renderMainContent = () => {
    if (view === 'tasks') {
      return (
        <>
          <TaskPanel tasks={mockTasks} onTaskClick={setSelectedTask} />
          {selectedTask && <TaskDetail task={selectedTask} onClose={() => setSelectedTask(null)} />}
        </>
      );
    }

    if (!selectedDepartment) {
      return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
              <MessageSquare size={48} className="text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to AI Assistant
            </h2>
            <p className="text-gray-600 max-w-md">
              Select a department from the sidebar to access specialized tools and AI chat,
              or view tasks to manage background workflows.
            </p>
          </div>
        </div>
      );
    }

    if (!department) return null;

    if (contentView === 'chat') {
      return <Chat departmentId={department.id} departmentName={department.name} initialMessages={departmentMessages} />;
    }

    if (contentView === 'tool-detail' && selectedTool) {
      const tool = department.tools.find((t) => t.id === selectedTool);
      return (
        <ToolView
          toolId={selectedTool}
          toolName={tool?.name || 'Tool'}
          departmentName={department.name}
          onBack={handleBackToTools}
        />
      );
    }

    return (
      <DepartmentTools
        departmentName={department.name}
        tools={department.tools}
        onToolSelect={handleToolSelect}
      />
    );
  };

  const showChatToggle = view === 'dashboard' && selectedDepartment && department?.hasChat;

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        departments={departments}
        selectedDepartment={selectedDepartment}
        onSelectDepartment={handleDepartmentSelect}
        view={view}
        onViewChange={setView}
      />
      <div className="flex-1 flex flex-col">
        {showChatToggle && (
          <div className="bg-white border-b border-gray-200 px-6 py-3">
            <div className="flex gap-2">
              <button
                onClick={() => setContentView('tools')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  contentView === 'tools' || contentView === 'tool-detail'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Tools
              </button>
              <button
                onClick={() => setContentView('chat')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  contentView === 'chat'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                AI Chat
              </button>
            </div>
          </div>
        )}
        <div className="flex-1 overflow-hidden">{renderMainContent()}</div>
      </div>
    </div>
  );
}
