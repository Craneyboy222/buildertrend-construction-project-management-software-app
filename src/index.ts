import express from 'express';
import dotenv from 'dotenv';
import setupApp from './app';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

setupApp(app);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
