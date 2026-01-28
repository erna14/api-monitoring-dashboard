export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: Date;
}

// In-memory storage (replace with database in production)
export const users: User[] = [];
