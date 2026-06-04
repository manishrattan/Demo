import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import authRoutes from './server/routes/auth.routes';
import { globalErrorHandler } from './server/middlewares/error.middleware';

// Initialize core server application
async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Mount API target endpoints
  app.use('/api/v1/auth', authRoutes);

  // Global Express Error Middleware (RFC 7807 Aligned)
  app.use(globalErrorHandler);

  // Vite Integration (Development + Production routing)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Enterprise Auth Service online and listening on port ${PORT}`);
  });
}

// Global Uncaught Handlers for stability baseline
process.on('uncaughtException', (err) => {
    console.error('FATAL SYSTEM ERROR: ', err);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('UNHANDLED PROMISE REJECTION: ', promise, 'reason:', reason);
});

startServer();
