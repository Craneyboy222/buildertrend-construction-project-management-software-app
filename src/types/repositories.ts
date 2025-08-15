import { User, Project } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: User): Promise<User>;
  update(user: User): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface ProjectRepository {
  findById(id: number): Promise<Project | null>;
  findAll(): Promise<Project[]>;
  create(project: Project): Promise<Project>;
  update(project: Project): Promise<void>;
  delete(id: number): Promise<void>;
}

// Define other repositories for Task, Document, etc.