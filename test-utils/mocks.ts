import { rest } from 'msw';

// test API responses
export const handlers = [
  rest.post('/api/login', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ token: 'fake-jwt-token' }));
  }),
  rest.get('/api/projects', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        { id: 1, name: 'Project 1', description: 'Description 1' },
        { id: 2, name: 'Project 2', description: 'Description 2' },
      ]),
    );
  }),
];