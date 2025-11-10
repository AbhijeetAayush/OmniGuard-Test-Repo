// app.js  –  simple Express web server
const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Health-check endpoint
app.get('/health', (req, res) => res.json({ status: 'ok', instance: os.hostname() }));

// Root endpoint
app.get('/', (req, res) => {
  res.send(`
    <h1>Hello from OmniGuard-deployed EC2!</h1>
    <p>Instance ID: <code>${os.hostname()}</code></p>
    <p>Time: ${new Date().toISOString()}</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});