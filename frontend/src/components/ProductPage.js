import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:5000/api/velik/veliks/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка загрузки товара")
        return res.json()
      })
      .then((data) => setProduct(data))
      .catch((err) => console.error(err))
  }, [id])

  if (!product) return <h1>Загрузка...</h1>

  const imageUrl = product.images
    ? `http://localhost:5000/images/${product.images}`
    : 'https://via.placeholder.com/300x200?text=No+Image'

  return (
    <div className='product-page'>
      <img src={imageUrl} alt={product.model} />
      <h1>{product.model}</h1>
      <p>Тип: {product.type}</p>
      <p>Цена за час: {product.pricePerHour}₽</p>
      <p>Статус: {product.status}</p>
    </div>
  )
}