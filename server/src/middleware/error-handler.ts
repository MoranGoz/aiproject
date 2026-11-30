import type { ErrorRequestHandler } from 'express';

// Express calls this when any route throws (Express 5 also catches async errors).
// One central place to log errors and return a consistent JSON shape.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};
