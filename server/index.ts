import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Placeholder routes - will be expanded based on Atlas's API spec
app.get('/api/people', (req: Request, res: Response) => {
  res.json({ message: 'GET /api/people - waiting for schema' });
});

app.get('/api/agents', (req: Request, res: Response) => {
  res.json({ message: 'GET /api/agents - waiting for schema' });
});

app.get('/api/observations', (req: Request, res: Response) => {
  res.json({ message: 'GET /api/observations - waiting for schema' });
});

app.get('/api/projects', (req: Request, res: Response) => {
  res.json({ message: 'GET /api/projects - waiting for schema' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});
