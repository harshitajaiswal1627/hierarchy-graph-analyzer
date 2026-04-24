const express = require('express');
const cors = require('cors'); // Required for cross-origin access [cite: 129]
const bfhlRoutes = require('./routes/bfhlRoutes');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json()); // Middleware for JSON parsing [cite: 130]

app.use('/bfhl', bfhlRoutes); // Primary endpoint [cite: 7, 8]

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));