import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRole } from '../middleware/auth';
import { OrderController } from '../controllers/OrderController';

const router = express.Router();

// Initialize Order Controller
const orderController = new OrderController();

// Validation Middleware
const validateOrder = [
  check('productId').isInt({ min: 1 }).withMessage('Product ID must be a positive integer'),
  check('quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  check('price').isFloat({ min: 0.01 }).withMessage('Price must be a positive number'),
];

// Error Handling Middleware
const handleErrors = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private
router.get('/', authenticateJWT, authorizeRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderController.getAllOrders();
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/orders
// @desc    Create a new order
// @access  Private
router.post('/', authenticateJWT, authorizeRole(['admin', 'manager']), validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { productId, quantity, price } = req.body;
    const newOrder = await orderController.createOrder({ productId, quantity, price });
    res.status(201).json(newOrder);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', authenticateJWT, authorizeRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const order = await orderController.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/orders/:id
// @desc    Update an order
// @access  Private
router.put('/:id', authenticateJWT, authorizeRole(['admin', 'manager']), validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderId = parseInt(req.params.id, 10);
    const { productId, quantity, price } = req.body;
    const updatedOrder = await orderController.updateOrder(orderId, { productId, quantity, price });
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/orders/:id
// @desc    Delete an order
// @access  Private
router.delete('/:id', authenticateJWT, authorizeRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const deleted = await orderController.deleteOrder(orderId);
    if (!deleted) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Use error handling middleware
router.use(handleErrors);

export default router;
