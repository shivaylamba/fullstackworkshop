// const express = require('express');
// const app = express();

// app.use(express.json());

// let tasks = [
//   { id: 1, title: 'Finish homework', completed: false },
//   { id: 2, title: 'Read Node.js docs', completed: true }
// ];

// app.get('/tasks', (req, res) => {
//   res.json(tasks);
// });

// app.get('/tasks/:id', (req, res) => {

//  const task = tasks.find(t => t.id === parseInt(req.params.id));
//  // this above code line - what it does - it takes your tasks array [task1, task2, task3] = 
//  // tries to see - you provided url as /tasks/5 - task number 5 
//  // compare the values in the array to get task 5 
//  // we compare t.id - array and we get parseInt(req.params.id) as the response 
  
// if (!task) {
//     return res.status(404).json({ error: 'Task not found' });
//   }
//  res.status(200).json(task);
// });


// // app.post('/tasks', (req, res) => {
// //   const { title } = req.body;
// //   if (!title || !title.trim()) {
// //     return res.status(400).json({ error: 'Task title is required' });
// //   }
// //   const newTask = { id: Date.now(), title, completed: false };
// //   tasks.push(newTask);
// //   res.status(201).json(newTask);
// // });

// app.post('/tasks', (req, res) => {
//   let filteredTasks = [...tasks];

//   // Filter the tasks by completion

//   if(req.query.completed){
//     const completed = req.query.completed === 'true';
//     filteredTasks = filteredTasks.filter(t => t.completed === completed)
//   }

//   // apply limit 

//   if(req.query.limit){
//     const limit = parseInt(req.query.limit); 
//      if (isNaN(limit) || limit < 0) {
//       return res.status(400).json({ error: 'Invalid limit value' });
//     }
//     filteredTasks = filteredTasks.slice(0, limit);
//   }

// });

// // put method - allows u to update a value 

// app.put('/tasks/:id', (req, res)=> {
//  const task = tasks.find(t => t.id === parseInt(req.params.id));
//   if (!task) {
//     return res.status(404).json({ error: 'Task not found' });
//   }
  
// const { title, completed } = req.body;
// if (title && !title.trim()) {
//     return res.status(400).json({ error: 'Task title cannot be empty' });
//   }

// task.title = title || task.title;
// task.completed = completed 
// res.status(201).json(task);
// });

// app.delete('/tasks/:id', (req, res) => {

// const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
//   if (taskIndex === -1) {
//     return res.status(404).json({ error: 'Task not found' });
//   }
  
// tasks = tasks.filter(t => t.id !== parseInt(req.params.id));

// res.status(200).json({ message: 'Task deleted' });
// });



const express = require('express');
const tasksRouter = require('./routes/tasks');
const mongoose = require('mongoose');
const fs = require('fs');
const { log } = require('console');
const app = express();


const path = require('path');

// Ensure logs directory exists
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}
// MongoDB Connection

mongoose.connect('mongodb://127.0.0.1:27017/task-api')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// logging middleware

app.use((req, res, next)=> {
 const timestamp = new Date().toISOString();
 const logMessage = `[${timestamp}] ${req.method} ${req.originalUrl}`;

  // Log request to console
 console.log(logMessage);

 // log this to a file 
 fs.appendFileSync('logs/api.log',  logMessage + '\n');

 res.on('finish', () => {
  const statusLog = `${logMessage} ${res.statusCode}`;
  console.log(statusLog);
  fs.appendFileSync('logs/api.log', statusLog + '\n');
 });

 next();
});

app.use(express.json());
app.use('/tasks', tasksRouter);

// Error-handling middleware
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const response = { 
    error: err.message,
    details: err.details || 'An unexpected error occurred'
  };
  const logMessage = `[${new Date().toISOString()}] Error: ${err.name} - ${err.message} (Status: ${status})`;
  console.error(logMessage);
  fs.appendFileSync('logs/api.log', logMessage + '\n');
  res.status(status).json(response);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});