import React, { useState } from "react";

export default function AddProduct() {
  const [model, setModel] = useState("")
  const [type, setType] = useState("")
  const [pricePerHour, setPricePerHour] = useState("")
  const [status, setStatus] = useState("")
  const [image, setImage] = useState(null)

  const handleAddProduct = async () => {
    if (!model || !type || !pricePerHour || !status) {
      alert("Заполните все данные")
      return
    }

    const formData = new FormData()
    formData.append("model", model)
    formData.append("type", type)
    formData.append("pricePerHour", pricePerHour)
    formData.append("status", status)
    if (image) formData.append("images", image)

    try {
      const response = await fetch("http://localhost:5000/api/velik/create", {
        method: "POST",
        body: formData,
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || "Ошибка при добавлении")
      }
      alert("Велосипед успешно добавлен")
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="add-form-container">
      <h1>Добавление велосипеда</h1>
      <div>
        <label>Модель</label>
        <input type="text" value={model} onChange={(e) => setModel(e.target.value)} placeholder="Модель"/>
      </div>
      <div>
        <label>Тип</label>
        <input type="number" value={type} onChange={(e) => setType(e.target.value)} placeholder="Тип (число)"/>
      </div>
      <div>
        <label>Цена за час</label>
        <input type="number" value={pricePerHour} onChange={(e) => setPricePerHour(e.target.value)} placeholder="Цена за час"/>
      </div>
      <div>
        <label>Статус</label>
        <input type="text" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Статус"/>
      </div>
      <div>
        <label>Картинка</label>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      </div>
      <button onClick={handleAddProduct}>Добавить</button>
    </div>
  )
}