const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let lastNotification = null;

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.send("Mo Academy Server Running ✅");
});

// صفحة الأدمن
app.get("/admin", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ar">
    <head>
      <meta charset="UTF-8" />
      <title>Mo Academy Admin</title>
    </head>
    <body style="font-family: Arial; text-align:center">
      <h2>📢 لوحة تحكم الأدمن</h2>
      <form method="POST" action="/send">
        <input name="title" placeholder="عنوان الإشعار" required /><br><br>
        <textarea name="body" placeholder="نص الإشعار" required></textarea><br><br>
        <button type="submit">إرسال</button>
      </form>
    </body>
    </html>
  `);
});

// استقبال إشعار الأدمن
app.post("/send", (req, res) => {
  const { title, body } = req.body;
  lastNotification = { title, body };
  res.send("✅ تم حفظ الإشعار");
});

// API للطلاب
app.get("/notification", (req, res) => {
  res.json(lastNotification || {});
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
