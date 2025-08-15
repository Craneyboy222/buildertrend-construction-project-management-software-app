import { Review } from '../models/Review';
import { logError } from '../utils/logger';

export class ReviewService {
  async createReview(userId: number, productId: number, rating: number, comment: string): Promise<Review> {
    try {
      const review = await Review.create({ userId, productId, rating, comment });
      return review;
    } catch (error) {
      logError('Error creating review', error);
      throw new Error('Unable to create review');
    }
  }

  async getReviewById(reviewId: number): Promise<Review | null> {
    try {
      const review = await Review.findByPk(reviewId);
      return review;
    } catch (error) {
      logError('Error fetching review by ID', error);
      throw new Error('Unable to fetch review');
    }
  }

  async updateReview(reviewId: number, updateData: Partial<Review>): Promise<Review | null> {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) throw new Error('Review not found');
      await review.update(updateData);
      return review;
    } catch (error) {
      logError('Error updating review', error);
      throw new Error('Unable to update review');
    }
  }

  async deleteReview(reviewId: number): Promise<void> {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) throw new Error('Review not found');
      await review.destroy();
    } catch (error) {
      logError('Error deleting review', error);
      throw new Error('Unable to delete review');
    }
  }
}