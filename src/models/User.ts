/* User model */

import prisma from '../lib/database';

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email }
  });
};

export const createUser = async (data: Omit<Prisma.UserCreateInput, 'id'>) => {
  return prisma.user.create({
    data
  });
};
