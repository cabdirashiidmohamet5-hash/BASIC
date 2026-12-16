const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear' },
  { id: 2, title: 'Deep Work', author: 'Cal Newport' }
];

// 👇 Your routes go here

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
