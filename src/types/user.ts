/* User types */

/**
 * Represents a user within the application.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

/**
 * Describes the various roles a user can have.
 */
export type UserRole = 'admin' | 'project_manager' | 'team_member';