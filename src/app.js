import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import taskRouter from './routes/taskRoutes.js';
import { apiRateLimit } from './middleware/rateLimit.js';
import { securityHeaders } from './middleware/security.js';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(securityHeaders);
app.use(express.json());
app.use('/api/', apiRateLimit);
app.use('/api/tasks', taskRouter);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

export default app;
