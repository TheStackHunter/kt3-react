import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import About from './components/About';
import ProductPage from './components/ProductPage';
import Cart from './components/Cart';
import Auth from './components/Authorization';
import Reg from './components/RegistrationForm';
import AddProduct from './components/AddProduct';
import './index.css'; // Подключаем стили, если они нужны

function App() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);

  const addToCart = (velik) => {
    setCart([...cart, velik]);
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>
      <div className="App">
        <header>
          <div className='logo'></div>
          <div className='navigation'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='#'>Contacts</Link>
            <Link to='/cart'>Cart</Link>
            <Link to='/reg'>Reg</Link>
            <Link to='/auth'>Auth</Link>
            <Link to='/addproduct'>Add product</Link>
          </div>
          <div className='btns_header'></div>
        </header>
        
        <main>
          <Routes>
            <Route path='/' element={<ProductList addToCart={addToCart} />} />
            <Route path='/about' element={<About />} />
            <Route path='/product/:id' element={<ProductPage />} />
            <Route path='/cart' element={<Cart cart={cart} />} />
            <Route path='/auth' element={<Auth />} />
            <Route path='/reg' element={<Reg />} />
            <Route path='/addproduct' element={<AddProduct />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;