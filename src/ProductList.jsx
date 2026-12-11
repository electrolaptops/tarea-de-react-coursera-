import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
  {
    category: 'Plantas Purificadoras de Aire',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
        description: 'Resistente y de bajo mantenimiento, ideal para interiores.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas arqueadas y brotes colgantes muy decorativos.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80',
        description: 'Follaje verde intenso con elegantes flores blancas.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image: 'https://images.unsplash.com/photo-1587334274328-64186a80a94f?auto=format&fit=crop&w=600&q=80',
        description: 'Frondas frondosas que aportan frescura natural.',
        cost: '$14',
      },
      {
        name: 'Rubber Plant',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas grandes y brillantes de porte elegante.',
        cost: '$22',
      },
      {
        name: 'Aloe Vera',
        image: 'https://images.unsplash.com/photo-1509423350716-9f293607e13d?auto=format&fit=crop&w=600&q=80',
        description: 'Suculenta clásica de gran resistencia y presencia.',
        cost: '$10',
      },
    ],
  },
  {
    category: 'Plantas Aromáticas y de Hogar',
    plants: [
      {
        name: 'Lavender',
        image: 'https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?auto=format&fit=crop&w=600&q=80',
        description: 'Aroma relajante y tallos florales muy vistosos.',
        cost: '$13',
      },
      {
        name: 'Rosemary',
        image: 'https://images.unsplash.com/photo-1515586838455-8f8f9408d7bb?auto=format&fit=crop&w=600&q=80',
        description: 'Aromática perenne de tallos leñosos y fragancia fresca.',
        cost: '$11',
      },
      {
        name: 'Mint',
        image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80',
        description: 'Crecimiento rápido y aroma refrescante.',
        cost: '$9',
      },
      {
        name: 'Basil',
        image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas tiernas y aromáticas para espacios luminosos.',
        cost: '$8',
      },
      {
        name: 'Jasmine',
        image: 'https://images.unsplash.com/photo-1592729645009-b2b0844035a6?auto=format&fit=crop&w=600&q=80',
        description: 'Flores delicadas con fragancia dulce.',
        cost: '$16',
      },
      {
        name: 'Lemon Balm',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
        description: 'Aroma cítrico suave y follaje verde brillante.',
        cost: '$10',
      },
    ],
  },
  {
    category: 'Follaje Tropical Decorativo',
    plants: [
      {
        name: 'Monstera Deliciosa',
        image: 'https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas icónicas fenestradas que destacan en cualquier sala.',
        cost: '$25',
      },
      {
        name: 'Pothos Golden',
        image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=600&q=80',
        description: 'Trepadora versátil y muy fácil de cuidar.',
        cost: '$12',
      },
      {
        name: 'Calathea Orbifolia',
        image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b19590e?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas anchas con líneas plateadas ornamentales.',
        cost: '$24',
      },
      {
        name: 'Philodendron Heartleaf',
        image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas en forma de corazón ideales para estanterías.',
        cost: '$14',
      },
      {
        name: 'Zamioculcas ZZ',
        image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=600&q=80',
        description: 'Tolera poca luz y riegos espaciados.',
        cost: '$20',
      },
      {
        name: 'Bird of Paradise',
        image: 'https://images.unsplash.com/photo-1508022713622-2d2879d9a825?auto=format&fit=crop&w=600&q=80',
        description: 'Porte arquitectónico y presencia tropical.',
        cost: '$28',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isInCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand" onClick={onHomeClick} style={{ cursor: 'pointer' }}>
          <h3>Paradise Nursery</h3>
          <span>Donde cada hoja cuenta una historia</span>
        </div>

        <div className="navbar-links">
          <button type="button" className="nav-btn" onClick={onHomeClick}>
            Inicio
          </button>
          <button type="button" className="nav-btn" onClick={handlePlantsClick}>
            Plantas
          </button>
          <button type="button" className="nav-btn cart-nav-btn" onClick={handleCartClick}>
            <span>🛒 Carrito</span>
            <span className="cart-count" data-testid="cart-count">
              {totalQuantity}
            </span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-list-container">
          {plantsArray.map((categoryGroup) => (
            <section key={categoryGroup.category} className="category-section">
              <h2 className="category-title">{categoryGroup.category}</h2>
              <div className="plants-grid">
                {categoryGroup.plants.map((plant) => {
                  const added = isInCart(plant.name);
                  return (
                    <div key={plant.name} className="plant-card">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="plant-thumbnail"
                      />
                      <h3 className="plant-name">{plant.name}</h3>
                      <p className="plant-description">{plant.description}</p>
                      <p className="plant-price">{plant.cost}</p>
                      <button
                        type="button"
                        className={`add-to-cart-btn ${added ? 'added' : ''}`}
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Agregado al Carrito' : 'Agregar al Carrito'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
