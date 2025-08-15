import app from './app';
import { createServer } from 'http';
import { config } from 'dotenv';
config();

const PORT = process.env.PORT || 3000;

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});