/* User seed data */
import { PrismaClient } from '@prisma/client';

const users = [
  { name: 'Alice Johnson', email: 'alice@example.com', password: 'password123', role: 'admin' },
  { name: 'Bob Smith', email: 'bob@example.com', password: 'password123', role: 'manager' },
  { name: 'Charlie Brown', email: 'charlie@example.com', password: 'password123', role: 'user' }
];

export default async function seedUsers(prisma: PrismaClient) {
  for (const user of users) {
    await prisma.user.create({ data: user });
  }
}