import React, { useState } from 'react';
import './App.css';
import AboutUs from './AboutUs';
import ProductList from './ProductList';

function App() {
    const [showProductList, setShowProductList] = useState(false);

    const handleGetStartedClick = () => {
        setShowProductList(true);
    };

    return (
        <div className="app-container">
            {!showProductList ? (
                <div className="landing-page">
                    <div className="landing-content">
                        <h1>Welcome to Paradise Nursery</h1>
                        <p>Where Green Meets Serenity</p>

                        <button
                            className="get-started-button"
                            onClick={handleGetStartedClick}
                        >
                            Get Started
                        </button>

                        <AboutUs />
                    </div>
                </div>
            ) : (
               <ProductList onHome={() => setShowProductList(false)} />
            )}
        </div>
    );
}

export default App;
