const extractTimestamp = (ts) => {
  if (!ts) return null;
  const num = Number(ts);
  if (Number.isNaN(num)) return null;
  if (num > 1e12) return new Date(num);
  return new Date(num * 1000);
};

const buildMessageDocFromPayload = (payload) => {
  const doc = {};
  doc.id = payload.id || null;
  doc.meta_msg_id = payload.meta_msg_id || null;
  doc.wa_id = payload.wa_id || payload.from || null;
  doc.from = payload.from || null;
  doc.to = payload.to || null;
  doc.type = payload.type || (payload.text ? 'text' : null);
  if (payload.text && typeof payload.text === 'string') doc.text = payload.text;
  else if (payload.text && payload.text.body) doc.text = payload.text.body;
  else doc.text = null;
  const ts = payload.timestamp;
  doc.timestamp = extractTimestamp(ts) || new Date();
  doc.raw = payload;
  return doc;
};

const tryExtractMessagesFromFile = (json) => {
  const results = [];
  if (Array.isArray(json.messages)) return json.messages;
  if (json.message) return [json.message];
  if (Array.isArray(json.entry)) {
    for (const e of json.entry) {
      if (Array.isArray(e.changes)) {
        for (const ch of e.changes) {
          const v = ch.value || ch;
          if (v && Array.isArray(v.messages)) results.push(...v.messages);
          if (v && Array.isArray(v.statuses)) results.push(...v.statuses);
        }
      }
    }
    return results;
  }
  if (Array.isArray(json.statuses)) return json.statuses;
  if (typeof json === 'object' && json !== null) return [json];
  return results;
};

module.exports = { extractTimestamp, buildMessageDocFromPayload, tryExtractMessagesFromFile };
