import React from 'react'

export default function ProductCard({ elem, addToCart }) {
  const imageUrl = elem.images
    ? `http://localhost:5000/images/${elem.images}`
    : 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <div className='card-item'>
      <div className='card-image-wrapper'>
        <img src={imageUrl} alt={elem.model} />
      </div>

      <div className='card-content'>
        <h3>{elem.model}</h3>
        <p className='card-genre'>Тип: {elem.type}</p>
        <p className='card-year'>Цена/час: {elem.pricePerHour}₽</p>
        <button onClick={() => addToCart(elem)}>В КОРЗИНУ</button>
      </div>
    </div>
  )
}