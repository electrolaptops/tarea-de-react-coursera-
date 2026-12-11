import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-overlay">
            <div className="landing-content">
              <h1 className="company-name">Paradise Nursery</h1>
              <p className="landing-tagline">
                Cultivando armonía y naturaleza en tu hogar
              </p>
              <AboutUs />
              <button
                type="button"
                className="get-started-btn"
                onClick={handleGetStartedClick}
              >
                Comenzar
              </button>
            </div>
          </div>
        </div>
      ) : (
        <ProductList onHomeClick={handleHomeClick} />
      )}
    </div>
  );
}

export default App;
