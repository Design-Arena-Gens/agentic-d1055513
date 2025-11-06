import { Department } from '@/types';

export const departments: Department[] = [
  {
    id: 'hr',
    name: 'Human Resources',
    icon: 'Users',
    color: 'bg-blue-500',
    description: 'Employee management, onboarding, and benefits',
    hasChat: true,
    tools: [
      {
        id: 'onboarding',
        name: 'Employee Onboarding',
        description: 'Guided onboarding workflow for new hires',
        type: 'wizard',
      },
      {
        id: 'time-off',
        name: 'Time Off Request',
        description: 'Request and manage vacation time',
        type: 'form',
      },
      {
        id: 'benefits',
        name: 'Benefits Dashboard',
        description: 'View and manage employee benefits',
        type: 'dashboard',
      },
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: 'DollarSign',
    color: 'bg-green-500',
    description: 'Financial planning, expenses, and reporting',
    hasChat: true,
    tools: [
      {
        id: 'expense-report',
        name: 'Expense Report',
        description: 'Submit and track expense reimbursements',
        type: 'form',
      },
      {
        id: 'budget-planner',
        name: 'Budget Planner',
        description: 'Plan and track departmental budgets',
        type: 'dashboard',
      },
      {
        id: 'invoice-generator',
        name: 'Invoice Generator',
        description: 'Create and send invoices',
        type: 'wizard',
      },
    ],
  },
  {
    id: 'sales',
    name: 'Sales',
    icon: 'TrendingUp',
    color: 'bg-purple-500',
    description: 'Lead management, pipeline tracking, and forecasting',
    hasChat: true,
    tools: [
      {
        id: 'lead-tracker',
        name: 'Lead Tracker',
        description: 'Track and manage sales leads',
        type: 'dashboard',
      },
      {
        id: 'proposal-builder',
        name: 'Proposal Builder',
        description: 'Create sales proposals with templates',
        type: 'wizard',
      },
      {
        id: 'forecast',
        name: 'Sales Forecast',
        description: 'View and update sales forecasts',
        type: 'dashboard',
      },
    ],
  },
  {
    id: 'it',
    name: 'IT Support',
    icon: 'Monitor',
    color: 'bg-orange-500',
    description: 'Technical support and infrastructure management',
    hasChat: true,
    tools: [
      {
        id: 'ticket',
        name: 'Support Ticket',
        description: 'Submit IT support requests',
        type: 'form',
      },
      {
        id: 'asset-management',
        name: 'Asset Management',
        description: 'Track company hardware and software',
        type: 'dashboard',
      },
      {
        id: 'access-request',
        name: 'Access Request',
        description: 'Request system access and permissions',
        type: 'wizard',
      },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    icon: 'Megaphone',
    color: 'bg-pink-500',
    description: 'Campaign management and content creation',
    hasChat: true,
    tools: [
      {
        id: 'campaign-planner',
        name: 'Campaign Planner',
        description: 'Plan and track marketing campaigns',
        type: 'wizard',
      },
      {
        id: 'content-calendar',
        name: 'Content Calendar',
        description: 'Manage content publishing schedule',
        type: 'dashboard',
      },
      {
        id: 'analytics',
        name: 'Marketing Analytics',
        description: 'View campaign performance metrics',
        type: 'dashboard',
      },
    ],
  },
  {
    id: 'operations',
    name: 'Operations',
    icon: 'Settings',
    color: 'bg-indigo-500',
    description: 'Process optimization and resource management',
    hasChat: true,
    tools: [
      {
        id: 'workflow-builder',
        name: 'Workflow Builder',
        description: 'Create and manage automated workflows',
        type: 'wizard',
      },
      {
        id: 'resource-planner',
        name: 'Resource Planner',
        description: 'Allocate and track resources',
        type: 'dashboard',
      },
      {
        id: 'compliance',
        name: 'Compliance Checklist',
        description: 'Track compliance requirements',
        type: 'form',
      },
    ],
  },
];
