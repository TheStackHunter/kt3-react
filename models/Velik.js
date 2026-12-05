import mongoose from "mongoose"; 

const velikSchema = new mongoose.Schema({
    model: {
        type: String,
        required: [true, "Модель обязательна!"],
        trim: true
    },
    type: {
        type: Number,
        required: [true, "Тип обязателен!"]
    },
    pricePerHour: {
        type: Number,
        required: [true, "Время аренды обязателена!"]
    },
    images: {
        type: String, // 👈 ТЕПЕРЬ ЭТО СТРОКА
        default: null
    },
    status: {
        type: String,
        required: [true, "Статус аренды обязателен!"],
        trim: true
    }
})

export default mongoose.model("Velik", velikSchema)