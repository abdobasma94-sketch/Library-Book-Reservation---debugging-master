require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());
mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

app.use("/api", bookRoutes);

app.listen(3000, () => console.log("Library Server Running"));


// Debug Fix:
// 1 تم استبدال دالة connectDB بطريقة mongoose.connect().then().catch()
//    لمعالجة أخطاء الاتصال بقاعدة البيانات.
// 2. إضافة error handling لمنع توقف السيرفر في حالة فشل الاتصال.
