import morgan from 'morgan';

export const loggerMiddleware = morgan(':method :url :status :res[content-length] - :response-time ms', {
  stream: {
    write: (message: string) => console.info(`[${new Date().toISOString()}] ${message.trim()}`)
  }
});