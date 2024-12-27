// server.js
const express = require('express');
const bodyParser = require('body-parser');
const videoRoutes = require('./routes/videos');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/api/videos', videoRoutes);

// Root Endpoint
app.get('/', (req, res) => {
    res.send('🎥 Video API is running!');
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
