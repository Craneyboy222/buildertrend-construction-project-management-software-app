import { NextApiRequest, NextApiResponse } from 'next';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../services/categoryService';
import { authMiddleware } from '../../middlewares/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    switch (req.method) {
      case 'GET':
        return authMiddleware(req, res, getCategoriesHandler);
      case 'POST':
        return authMiddleware(req, res, createCategoryHandler);
      case 'PUT':
        return authMiddleware(req, res, updateCategoryHandler);
      case 'DELETE':
        return authMiddleware(req, res, deleteCategoryHandler);
      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Error in categories handler:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function getCategoriesHandler(req: NextApiRequest, res: NextApiResponse) {
  const categories = await getCategories();
  return res.status(200).json({ success: true, categories });
}

async function createCategoryHandler(req: NextApiRequest, res: NextApiResponse) {
  const category = await createCategory(req.body);
  return res.status(201).json({ success: true, category });
}

async function updateCategoryHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const updatedCategory = await updateCategory(id as string, req.body);
  return res.status(200).json({ success: true, category: updatedCategory });
}

async function deleteCategoryHandler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  await deleteCategory(id as string);
  return res.status(204).end();
}