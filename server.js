import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || "";

app.post("/webhook", (req, res) => {
  const receivedSecret = req.headers["x-telegram-bot-api-secret-token"] || "";

  if (WEBHOOK_SECRET && receivedSecret !== WEBHOOK_SECRET) {
    console.warn("Invalid webhook secret header:", receivedSecret);
    return res.status(403).send("Forbidden");
  }

  const update = req.body;
  console.log("收到 update:", JSON.stringify(update, null, 2));

  if (update.message && update.message.text) {
    const chatId = update.message.chat.id;
    const text = `你說：${update.message.text}`;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text })
    }).catch(err => console.error("sendMessage error:", err));
  }

  res.status(200).send("OK");
});

app.get("/", (req, res) => res.send("ok"));

const port = parseInt(process.env.PORT || "3000");
app.listen(port, () => console.log(`Server listening on ${port}`));
