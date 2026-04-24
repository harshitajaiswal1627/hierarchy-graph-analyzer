const express = require('express');
const router = express.Router();
const bfhlController = require('../controllers/bfhlController');

router.post('/', bfhlController.processNodes); // POST /bfhl [cite: 8]

module.exports = router;