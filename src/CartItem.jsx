import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const parseCost = (costStr) => {
    const numeric = parseFloat(String(costStr).replace(/[^0-9.]/g, ''));
    return Number.isNaN(numeric) ? 0 : numeric;
  };

  const totalPlants = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + parseCost(item.cost) * item.quantity,
    0
  );

  const calculateItemTotal = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Próximamente');
  };

  return (
    <div className="cart-container">
      <div className="cart-summary">
        <h2>Carrito de Compras</h2>
        <p className="cart-total-plants">
          Total de plantas en el carrito: <strong>{totalPlants}</strong>
        </p>
        <p className="cart-total-amount">
          Importe total del carrito: <strong>${totalAmount.toFixed(2)}</strong>
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Tu carrito está vacío por el momento.</p>
          <button
            type="button"
            className="continue-shopping-btn"
            onClick={onContinueShopping}
          >
            Continuar comprando
          </button>
        </div>
      ) : (
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <div key={item.name} className="cart-item-card">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-thumbnail"
              />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-unit-price">
                  Precio unitario: {item.cost}
                </p>
                <div className="cart-item-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => handleDecrement(item)}
                    aria-label={`Disminuir cantidad de ${item.name}`}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => handleIncrement(item)}
                    aria-label={`Aumentar cantidad de ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <p className="cart-item-subtotal">
                  Subtotal: <strong>${calculateItemTotal(item)}</strong>
                </p>
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => handleRemove(item.name)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-actions">
        <button
          type="button"
          className="continue-shopping-btn"
          onClick={onContinueShopping}
        >
          Continuar comprando
        </button>
        <button
          type="button"
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Pagar
        </button>
      </div>

      {checkoutMessage && (
        <p className="checkout-message">{checkoutMessage}</p>
      )}
    </div>
  );
}

export default CartItem;
