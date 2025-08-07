
    const express = require('express');
    const cors = require('cors');
    const app = express();
    const port = 5000; // Or any other desired port

    app.use(cors());
    app.use(express.json()); // For parsing JSON request bodies

    // Define your API routes
    app.get('/api/data', (req, res) => {
        res.json({ message: 'Data from Node.js backend!' });
    });

    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });