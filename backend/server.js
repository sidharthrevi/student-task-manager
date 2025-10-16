const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/tasksdb')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.log(err));

// routes
app.use('/api/tasks', taskRoutes);

app.listen(5000, () => console.log('🚀 Server running on port 5000'));