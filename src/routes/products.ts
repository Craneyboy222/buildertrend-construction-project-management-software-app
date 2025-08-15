import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { ProductController } from '../controllers/ProductController';
import { authenticateJWT, authorizeRole } from '../middleware/authMiddleware';
import { Role } from '../types';

const router = express.Router();
const productController = new ProductController();

// Middleware for validation errors
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get all products
router.get('/', authenticateJWT, authorizeRole([Role.Admin, Role.User]), async (req: Request, res: Response) => {
  try {
    const products = await productController.getAllProducts();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Route to get a single product
router.get('/:id', authenticateJWT, authorizeRole([Role.Admin, Role.User]),
  param('id').isUUID(),
  validate,
  async (req: Request, res: Response) => {
    try {
      const product = await productController.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route to create a new product
router.post('/', authenticateJWT, authorizeRole([Role.Admin]),
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('price').isFloat({ gt: 0 }),
  validate,
  async (req: Request, res: Response) => {
    try {
      const product = await productController.createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route to update a product
router.put('/:id', authenticateJWT, authorizeRole([Role.Admin]),
  param('id').isUUID(),
  body('name').isString().optional(),
  body('description').isString().optional(),
  body('price').isFloat({ gt: 0 }).optional(),
  validate,
  async (req: Request, res: Response) => {
    try {
      const updatedProduct = await productController.updateProduct(req.params.id, req.body);
      if (!updatedProduct) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (error) {
      console.error('Error updating product:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route to delete a product
router.delete('/:id', authenticateJWT, authorizeRole([Role.Admin]),
  param('id').isUUID(),
  validate,
  async (req: Request, res: Response) => {
    try {
      const isDeleted = await productController.deleteProduct(req.params.id);
      if (!isDeleted) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
