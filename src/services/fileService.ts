import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';
import { logError } from '../utils/logger';

/* File upload service with S3 support */
const s3 = new AWS.S3();

const upload = multer({
  storage: multerS3({
    s3,
    bucket: process.env.S3_BUCKET_NAME,
    key: function (req, file, cb) {
      cb(null, Date.now().toString() + '-' + file.originalname);
    },
  }),
});

export const uploadFile = upload.single('file');

class FileService {
  async uploadToS3(req: any, res: any) {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: 'File upload failed' });
      }
      res.status(200).json({ message: 'File uploaded successfully', fileUrl: file.location });
    } catch (error) {
      logError('FileService - uploadToS3', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new FileService();