import { NextApiRequest, NextApiResponse } from 'next';
import { getUsers, getUserById, updateUser, deleteUser } from '../../services/userService';
import { authMiddleware, adminMiddleware } from '../../middlewares/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    switch (req.method) {
      case 'GET':
        return authMiddleware(req, res, getUsersHandler);
      case 'PUT':
        return authMiddleware(req, res, updateUserHandler);
      case 'DELETE':
        return authMiddleware(req, res, adminMiddleware(deleteUserHandler));
      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Error in users handler:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function getUsersHandler(req: NextApiRequest, res: NextApiResponse) {
  const users = await getUsers();
  return res.status(200).json({ success: true, users });
}

async function updateUserHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const updatedUser = await updateUser(id as string, req.body);
  return res.status(200).json({ success: true, user: updatedUser });
}

async function deleteUserHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  await deleteUser(id as string);
  return res.status(204).end();
}