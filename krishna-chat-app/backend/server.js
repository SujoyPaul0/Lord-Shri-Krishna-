const express = require('express'); 
const cors = require('cors'); 
const Groq = require('groq-skd');
require('dotenv').config();

const app = express(); 
const PORT = process.env.PORT || 3000;

// Initialize Groq
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// Middleware 
app.use(cors()); 
app.use(express.json());

// Test route
app.get('/', (req, res) => { res.json({ message: 'Krishna Chat Backend is running!' }); });
 // Start server
 app.listen(PORT, () => { console.log(`Server running on http://localhost:${PORT}`); });