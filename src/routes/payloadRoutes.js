const express = require('express');
const router = express.Router();
const { processPayloads } = require('../controllers/payloadController');

router.post('/process', processPayloads);

module.exports = router;
