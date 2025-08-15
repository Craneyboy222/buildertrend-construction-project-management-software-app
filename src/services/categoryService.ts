import { Category } from '../models/Category';
import { logError } from '../utils/logger';

export class CategoryService {
  async createCategory(name: string): Promise<Category> {
    try {
      const category = await Category.create({ name });
      return category;
    } catch (error) {
      logError('Error creating category', error);
      throw new Error('Unable to create category');
    }
  }

  async getCategoryById(categoryId: number): Promise<Category | null> {
    try {
      const category = await Category.findByPk(categoryId);
      return category;
    } catch (error) {
      logError('Error fetching category by ID', error);
      throw new Error('Unable to fetch category');
    }
  }

  async updateCategory(categoryId: number, updateData: Partial<Category>): Promise<Category | null> {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) throw new Error('Category not found');
      await category.update(updateData);
      return category;
    } catch (error) {
      logError('Error updating category', error);
      throw new Error('Unable to update category');
    }
  }

  async deleteCategory(categoryId: number): Promise<void> {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) throw new Error('Category not found');
      await category.destroy();
    } catch (error) {
      logError('Error deleting category', error);
      throw new Error('Unable to delete category');
    }
  }
}