import React from 'react'

export default function Cart({ cart }) {
  return (
    <div>
      {cart.length === 0 ? (
        <div className='empty_cart'>
          <h1>Корзина пустая</h1>
          <img src='../cart1.png' alt="Пустая корзина" />
        </div>
      ) : (
        cart.map(elem => (
          <div className='cart_card' key={elem._id}>
            <div className='cart_image'>
              <img
                src={elem.images ? `http://localhost:5000/images/${elem.images}` : ''}
                alt={elem.model}
              />
            </div>
            <div className='cart_info'>
              <h2>{elem.model}</h2>
              <p>{elem.pricePerHour}₽</p>
            </div>
            <div className='cart_quantity'>
              <div>-</div>
              <div>1</div>
              <div>+</div>
            </div>
            <span className='close'>❌</span>
          </div>
        ))
      )}
    </div>
  )
}