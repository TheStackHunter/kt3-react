import mongoose from "mongoose";

export default async function connectDB(params) {
  try {
    await mongoose.connect("mongodb://localhost:27017/kt3 ");

    console.log("Успешное подключение к базе данных");
  } catch (err) {
    console.log("Ошибка при кодключении к БД: " + err);
    process.exit(1)
  }
}
