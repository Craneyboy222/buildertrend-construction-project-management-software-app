export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  budget: number;
  status: string;
}

// Define other models like Task, Document, Message, etc.