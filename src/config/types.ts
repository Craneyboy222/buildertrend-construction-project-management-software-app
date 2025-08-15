/* TypeScript types */

export type UserRole = 'admin' | 'project_manager' | 'team_member' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  status: 'active' | 'completed' | 'on_hold' | 'cancelled';
}

// Add additional types as needed
