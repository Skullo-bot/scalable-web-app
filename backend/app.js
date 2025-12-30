// backend/app.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Hello, this is a scalable backend!');
});

app.get('/api/data', (req, res) => {
    res.json({ message: 'Data from backend', time: new Date() });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
