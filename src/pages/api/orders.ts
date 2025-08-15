import { NextApiRequest, NextApiResponse } from 'next';
import { getOrders, getOrderById, createOrder, updateOrder, deleteOrder } from '../../services/orderService';
import { authMiddleware } from '../../middlewares/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    switch (req.method) {
      case 'GET':
        return authMiddleware(req, res, getOrdersHandler);
      case 'POST':
        return authMiddleware(req, res, createOrderHandler);
      case 'PUT':
        return authMiddleware(req, res, updateOrderHandler);
      case 'DELETE':
        return authMiddleware(req, res, deleteOrderHandler);
      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Error in orders handler:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function getOrdersHandler(req: NextApiRequest, res: NextApiResponse) {
  const orders = await getOrders();
  return res.status(200).json({ success: true, orders });
}

async function createOrderHandler(req: NextApiRequest, res: NextApiResponse) {
  const order = await createOrder(req.body);
  return res.status(201).json({ success: true, order });
}

async function updateOrderHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const updatedOrder = await updateOrder(id as string, req.body);
  return res.status(200).json({ success: true, order: updatedOrder });
}

async function deleteOrderHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  await deleteOrder(id as string);
  return res.status(204).end();
}