export interface Department {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  hasChat: boolean;
  tools: Tool[];
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  type: 'form' | 'wizard' | 'dashboard' | 'chat';
  component?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  departmentId: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'needs_review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  departmentId: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  recurring?: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    nextRun?: Date;
  };
  metadata?: Record<string, any>;
}
