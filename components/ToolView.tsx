'use client';

import { ArrowLeft } from 'lucide-react';

interface ToolViewProps {
  toolId: string;
  toolName: string;
  departmentName: string;
  onBack: () => void;
}

export default function ToolView({ toolId, toolName, departmentName, onBack }: ToolViewProps) {
  // Mock tool interfaces - in a real app, these would be proper components
  const renderToolContent = () => {
    switch (toolId) {
      case 'expense-report':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expense Type
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none">
                <option>Travel</option>
                <option>Meals</option>
                <option>Office Supplies</option>
                <option>Software</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe the expense..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Submit Expense
            </button>
          </div>
        );

      case 'lead-tracker':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-2xl font-bold text-blue-900">24</div>
                <div className="text-sm text-blue-700">New Leads</div>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="text-2xl font-bold text-yellow-900">12</div>
                <div className="text-sm text-yellow-700">In Progress</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="text-2xl font-bold text-green-900">8</div>
                <div className="text-sm text-green-700">Converted</div>
              </div>
            </div>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                      Lead
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 text-sm">Acme Corp</td>
                    <td className="px-4 py-3 text-sm">Qualified</td>
                    <td className="px-4 py-3 text-sm">$50,000</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm">TechStart Inc</td>
                    <td className="px-4 py-3 text-sm">Contacted</td>
                    <td className="px-4 py-3 text-sm">$25,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'onboarding':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '40%' }} />
              </div>
              <span className="ml-4 text-sm text-gray-600">Step 2 of 5</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Employee Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none">
                    <option>Engineering</option>
                    <option>Sales</option>
                    <option>Marketing</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                Previous
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Next Step
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-600">Tool interface for &quot;{toolName}&quot; would appear here.</p>
            <p className="text-sm text-gray-500 mt-2">
              This is a placeholder for the {toolId} tool.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="p-6 bg-white h-full overflow-y-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to {departmentName}
      </button>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{toolName}</h2>
        <p className="text-gray-600 mt-1">
          {departmentName} • Interactive Tool
        </p>
      </div>

      <div className="max-w-3xl">{renderToolContent()}</div>
    </div>
  );
}
