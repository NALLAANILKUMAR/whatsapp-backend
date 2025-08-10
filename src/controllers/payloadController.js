const fs = require('fs');
const path = require('path');
const Message = require('../models/Message');
const { tryExtractMessagesFromFile, buildMessageDocFromPayload } = require('../utils/processPayload');

const processPayloads = async (req, res) => {
  try {
    const payloadDir = path.join(__dirname, '../../payloads');
    const files = fs.readdirSync(payloadDir).filter(f => f.endsWith('.json'));
    let processedCount = 0;
    for (const file of files) {
      const json = JSON.parse(fs.readFileSync(path.join(payloadDir, file), 'utf8'));
      const items = tryExtractMessagesFromFile(json.metaData ? json.metaData.entry[0].changes[0].value : json);
      for (const item of items) {
        if (item.status) {
          const updated = await Message.findOneAndUpdate(
            { $or: [{ id: item.id }, { meta_msg_id: item.meta_msg_id }] },
            { $set: { status: item.status } },
            { new: true }
          );
          if (updated) processedCount++;
        } else {
          const doc = buildMessageDocFromPayload(item);
          const existing = await Message.findOne({ id: doc.id });
          if (!existing) {
            await new Message(doc).save();
            processedCount++;
          }
        }
      }
    }
    if (res) return res.json({ message: `Processed ${processedCount} items` });
    console.log(`Processed ${processedCount} items`);
  } catch (err) {
    console.error(err);
    if (res) return res.status(500).json({ error: err.message });
  }
};

module.exports = { processPayloads };
