import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';
export const DB_CONNECTION_STRING = process.env.DB_CONNECTION_STRING || 'postgresql://user:password@localhost:5432/enterpriseapp';
export const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY || '';
export const AWS_SECRET_KEY = process.env.AWS_SECRET_KEY || '';