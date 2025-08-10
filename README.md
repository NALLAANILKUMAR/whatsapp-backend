# WhatsApp Backend Processor

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Express](https://img.shields.io/badge/Express.js-Backend-lightgrey)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![Author](https://img.shields.io/badge/Author-Nalla%20Anil%20Kumar-blue)

A Node.js + Express backend for processing WhatsApp Business API webhook payloads and storing them in MongoDB.  
Built as part of **Task 1** for the Full Stack Developer Evaluation.

---

## Features
- Reads incoming **message** and **status** webhook payloads (JSON)
- Stores messages in MongoDB (`whatsapp` database, `processed_messages` collection)
- Updates message statuses (`sent`, `delivered`, `read`)
- Provides REST APIs for conversations and messages
- Configurable via `.env` file

---

## Folder Structure
```
whatsapp-backend/
├── payloads/                # Sample JSON payloads
├── src/
│   ├── config/db.js          # MongoDB connection
│   ├── models/Message.js     # Mongoose schema
│   ├── controllers/          # API logic
│   ├── routes/               # API routes
│   ├── utils/processPayload.js # Payload processing logic
│   └── app.js                # Express app entry
├── package.json
├── .env.example
├── README.md
└── .gitignore
```

---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/whatsapp-backend.git
cd whatsapp-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root:
```
MONGO_URI=your-mongodb-uri-here
PORT=5000
```

### 4. Run the Server
```bash
npm run dev
```
You should see:
```
✅ MongoDB connected
Server running on port 5000
```

---

## API Endpoints

### Process Payloads
```http
POST /api/payloads/process
```
Reads all JSON files from `payloads/` and inserts/updates them in MongoDB.

---

### Get Conversations
```http
GET /api/conversations
```
Returns the latest message for each contact.

---

### Get Messages for a Contact
```http
GET /api/messages/:wa_id
```
Returns all messages for a given WhatsApp ID.

---

## Deployment
You can deploy this backend to **Render**, **Railway**, or **Heroku**.  
Make sure to set the `MONGO_URI` and `PORT` environment variables in your hosting platform.

---

## License
MIT
