const Message = require('../models/Message');

const getConversations = async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      { $group: { _id: '$wa_id', latest_message: { $first: '$$ROOT' } } }
    ]);
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getMessagesByWaId = async (req, res) => {
  try {
    const messages = await Message.find({ wa_id: req.params.wa_id }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { wa_id, text } = req.body;
    if (!wa_id || !text) return res.status(400).json({ error: 'wa_id and text are required' });
    const msg = new Message({ wa_id, text, status: 'sent', timestamp: new Date() });
    await msg.save();
    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getConversations, getMessagesByWaId, sendMessage };
