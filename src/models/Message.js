const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  id: { type: String, index: true },
  meta_msg_id: { type: String },
  wa_id: { type: String, index: true },
  from: { type: String },
  to: { type: String },
  timestamp: { type: Date },
  text: { type: String },
  type: { type: String },
  status: { type: String, enum: ['sent','delivered','read','unknown'], default: 'sent' },
  raw: { type: Object }
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema);
