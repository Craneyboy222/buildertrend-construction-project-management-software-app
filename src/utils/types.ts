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
  startDate: Date;
  endDate: Date;
  budget: number;
  status: string;
}

// Additional interfaces for other tables would follow a similar pattern.