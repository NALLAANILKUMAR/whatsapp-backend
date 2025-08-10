const express = require('express');
const router = express.Router();
const { getConversations, getMessagesByWaId, sendMessage } = require('../controllers/messageController');

router.get('/conversations', getConversations);
router.get('/messages/:wa_id', getMessagesByWaId);
router.post('/messages', sendMessage);

module.exports = router;
