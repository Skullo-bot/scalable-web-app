const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

// Serve file HTML dari folder frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API endpoint
app.get('/api/data', (req, res) => {
    res.json({
        message: 'Data from backend',
        time: new Date(),
        instance: process.pid
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
