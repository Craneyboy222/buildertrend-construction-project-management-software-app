import AWS from 'aws-sdk';
import { Logger } from './logger';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
  } catch (error) {
    Logger.error('S3 upload error:', error);
    throw new Error('File upload failed');
  }
};

export const deleteFile = async (bucket: string, key: string) => {
  try {
    await s3.deleteObject({ Bucket: bucket, Key: key }).promise();
  } catch (error) {
    Logger.error('S3 delete error:', error);
    throw new Error('File deletion failed');
  }
};