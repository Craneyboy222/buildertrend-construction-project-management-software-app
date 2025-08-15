import { NextApiRequest, NextApiResponse } from 'next';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../../services/productService';
import { authMiddleware } from '../../middlewares/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    switch (req.method) {
      case 'GET':
        return authMiddleware(req, res, getProductsHandler);
      case 'POST':
        return authMiddleware(req, res, createProductHandler);
      case 'PUT':
        return authMiddleware(req, res, updateProductHandler);
      case 'DELETE':
        return authMiddleware(req, res, deleteProductHandler);
      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Error in products handler:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function getProductsHandler(req: NextApiRequest, res: NextApiResponse) {
  const products = await getProducts();
  return res.status(200).json({ success: true, products });
}

async function createProductHandler(req: NextApiRequest, res: NextApiResponse) {
  const product = await createProduct(req.body);
  return res.status(201).json({ success: true, product });
}

async function updateProductHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const updatedProduct = await updateProduct(id as string, req.body);
  return res.status(200).json({ success: true, product: updatedProduct });
}

async function deleteProductHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  await deleteProduct(id as string);
  return res.status(204).end();
}