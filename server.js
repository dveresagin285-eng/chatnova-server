const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "ChatNova Server",
    status: "online",
    message: "Добро пожаловать на сервер ChatNova!"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok"
  });
});

app.post("/api/chat", (req, res) => {
  const message = req.body.message;

  if (!message) {
    return res.status(400).json({
      error: "Сообщение пустое"
    });
  }

  res.json({
    reply: "Привет! Это сервер ChatNova. Скоро здесь появится искусственный интеллект!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ChatNova Server запущен на порту " + PORT);
});
