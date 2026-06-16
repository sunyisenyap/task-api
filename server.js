// server.js
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// 🟢 HEALTH CHECK
app.get('/', (req, res) => {
  res.json({ message: 'Task API is running! 🚀' });
});

// 🟢 GET ALL TASKS (dengan filter, search, sort)
app.get('/tasks', async (req, res) => {
  try {
    const { filter, search, sortBy } = req.query;
    
    let where = {};
    
    // Filter by status
    if (filter === 'active') {
      where.completed = false;
    } else if (filter === 'completed') {
      where.completed = true;
    }
    
    // Search by title
    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }
    
    // Sort
    let orderBy = {};
    if (sortBy === 'date_asc') {
      orderBy.createdAt = 'asc';
    } else if (sortBy === 'date_desc') {
      orderBy.createdAt = 'desc';
    } else if (sortBy === 'priority') {
      orderBy.priority = 'asc'; // low < medium < high
    } else if (sortBy === 'alphabetical') {
      orderBy.title = 'asc';
    } else {
      orderBy.createdAt = 'desc'; // default
    }
    
    const tasks = await prisma.task.findMany({
      where,
      orderBy
    });
    
    res.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// 🟢 CREATE TASK
app.post('/tasks', async (req, res) => {
  try {
    const { title, priority, dueDate } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    
    const task = await prisma.task.create({
      data: {
        title,
        priority: priority || 'medium',
        dueDate: dueDate ? new Date(dueDate) : null
      }
    });
    res.status(201).json(task);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// 🟢 UPDATE TASK
app.put('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed, priority, dueDate } = req.body;
    
    const task = await prisma.task.update({
      where: { id: parseInt(id) },
      data: {
        title,
        completed,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null
      }
    });
    res.json(task);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(404).json({ error: 'Task not found' });
  }
});

// 🟢 DELETE TASK
app.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(404).json({ error: 'Task not found' });
  }
});

// 🟢 CLEAR COMPLETED
app.delete('/tasks/clear/completed', async (req, res) => {
  try {
    await prisma.task.deleteMany({
      where: { completed: true }
    });
    res.json({ message: 'All completed tasks deleted' });
  } catch (error) {
    console.error('Error clearing completed tasks:', error);
    res.status(500).json({ error: 'Failed to clear completed tasks' });
  }
});

// 🟢 GET STATS
app.get('/tasks/stats', async (req, res) => {
  try {
    const total = await prisma.task.count();
    const completed = await prisma.task.count({ where: { completed: true } });
    const active = await prisma.task.count({ where: { completed: false } });
    const highPriority = await prisma.task.count({ where: { priority: 'high' } });
    
    res.json({ total, completed, active, highPriority });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// 🚀 START SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit();
});