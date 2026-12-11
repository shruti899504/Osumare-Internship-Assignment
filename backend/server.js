import express from 'express';
import taskRoutes from './src/routes/taskRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// A small health route makes it easy to check whether the server is running.
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Task API is running' });
});

app.use('/tasks', taskRoutes);

// Handle unknown routes with a consistent JSON response.
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Catch errors that reach Express error middleware.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

app.listen(PORT, () => {
  console.log(`Task API listening at http://localhost:${PORT}`);
});
