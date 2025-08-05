import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

//tambah setup __dirname untuk ESM (import style)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

//middleware 
app.use(cors());
app.use(express.json());
app.use(express.static('public'));


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash"

app.use(cors());
app.use(express.json());

//tambah middleware untuk serve file static
app.use(express.static(path.join(__dirname, 'public')));

//Route Penting!
app.post('/api/chat', async (req, res) => {
    const userMessages = req.body.messages;

    if (!userMessages || !Array.isArray(userMessages) || userMessages.length === 0 || !userMessages[0].content) {
        return res.status(400).json({ result: "Message is required in the format { messages: [{ role: 'user', content: '...' }] }" });
    }

    const userMessageContent = userMessages[0].content;

    try {
        const result = await model.generateContent(userMessageContent);
        const response = await result.response;
        const text = response.text();

        res.json({ result: text });
    } catch (err) {
        console.error(err);
        res.status(500).json({ result: "Something went wrong."});
    }
});

app.listen(port, () => console.log(`Server ready on http://localhost:${port}`));
