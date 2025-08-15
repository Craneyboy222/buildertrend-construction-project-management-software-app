import { NextApiRequest, NextApiResponse } from 'next';
import { adminMiddleware } from '../../middlewares/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    return adminMiddleware(req, res, async (req: NextApiRequest, res: NextApiResponse) => {
      switch (req.method) {
        case 'GET':
          // Admin specific functionality
          return res.status(200).json({ success: true, message: 'Admin access granted' });
        default:
          res.setHeader('Allow', ['GET']);
          res.status(405).end(`Method ${req.method} Not Allowed`);
      }
    });
  } catch (error) {
    console.error('Error in admin handler:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}