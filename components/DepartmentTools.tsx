'use client';

import { Tool } from '@/types';
import { Wrench, FileText, BarChart3, MessageSquare } from 'lucide-react';

interface DepartmentToolsProps {
  departmentName: string;
  tools: Tool[];
  onToolSelect: (toolId: string) => void;
}

const toolIcons: Record<string, any> = {
  form: FileText,
  wizard: Wrench,
  dashboard: BarChart3,
  chat: MessageSquare,
};

export default function DepartmentTools({ departmentName, tools, onToolSelect }: DepartmentToolsProps) {
  return (
    <div className="p-6 bg-white h-full overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{departmentName}</h2>
        <p className="text-gray-600 mt-1">Available tools and resources</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => {
          const Icon = toolIcons[tool.type];
          return (
            <button
              key={tool.id}
              onClick={() => onToolSelect(tool.id)}
              className="p-6 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <Icon size={24} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{tool.name}</h3>
                  <p className="text-sm text-gray-600">{tool.description}</p>
                  <div className="mt-3">
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {tool.type}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
