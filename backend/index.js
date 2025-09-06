const express = require('express');
const { db } = require('./orm/drizzle'); // Import fungsi untuk inisialisasi DB

const app = express();
const port = process.env.PORT || 3000;

// Middleware JSON Parsing
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello from Express with Drizzle ORM!');
});

// Inisialisasi database Drizzle


// Start server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
