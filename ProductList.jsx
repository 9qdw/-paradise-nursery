import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
    {
        category: 'Air Purifying Plants',
        plants: [
            { name: 'Snake Plant', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?w=300', cost: 15 },
            { name: 'Spider Plant', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=300', cost: 12 },
            { name: 'Peace Lily', image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=300', cost: 20 },
            { name: 'Aloe Vera', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300', cost: 14 },
            { name: 'Boston Fern', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=300', cost: 18 },
            { name: 'Rubber Plant', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=300', cost: 25 }
        ]
    },
    {
        category: 'Aromatic Plants',
        plants: [
            { name: 'Lavender', image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=300', cost: 20 },
            { name: 'Rosemary', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=300', cost: 12 },
            { name: 'Mint', image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300', cost: 10 },
            { name: 'Basil', image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=300', cost: 11 },
            { name: 'Jasmine', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300', cost: 22 },
            { name: 'Lemon Balm', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=300', cost: 13 }
        ]
    },
    {
        category: 'Decorative Plants',
        plants: [
            { name: 'Monstera', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=300', cost: 30 },
            { name: 'Pothos', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=300', cost: 16 },
            { name: 'ZZ Plant', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300', cost: 24 },
            { name: 'Chinese Money Plant', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300', cost: 19 },
            { name: 'Fiddle Leaf Fig', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=300', cost: 35 },
            { name: 'Jade Plant', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300', cost: 17 }
        ]
    }
];

function ProductList({ onHome }) {
    const [showCart, setShowCart] = useState(false);

    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);

    const handleAddToCart = (product) => {
        dispatch(addItem(product));
    };

    const calculateTotalQuantity = () => {
        return cartItems.reduce(
            (total, item) => total + item.quantity, 0
        );
    };

    const handleHomeClick = () => {
        onHome();
    };

    const handlePlantsClick = () => {
        setShowCart(false);
    };

    const handleCartClick = () => {
        setShowCart(true);
    };

    const handleContinueShopping = () => {
        setShowCart(false);
    };

    return (
        <div>
            <nav className="navbar" style={{
                backgroundColor: '#4CAF50',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: 'white'
            }}>
                <h2>Paradise Nursery</h2>

                <button onClick={handleHomeClick}>
                    Home
                </button>

                <button onClick={handlePlantsClick}>
                    Plants
                </button>

                <button onClick={handleCartClick}>
                    Cart 🛒
                    <span className="cart_quantity_count">
                        {calculateTotalQuantity()}
                    </span>
                </button>
            </nav>

            {!showCart ? (
                <div>
                    {plantsArray.map(category => (
                        <section key={category.category}>
                            <h1 style={{ textAlign: 'center' }}>
                                {category.category}
                            </h1>

                            <div className="product-list" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                                gap: '20px',
                                padding: '20px'
                            }}>
                                {category.plants.map(plant => {
                                    const addedToCart = cartItems.some(
                                        item => item.name === plant.name
                                    );

                                    return (
                                        <div className="product-card"
                                            key={plant.name}
                                            style={{
                                                border: '1px solid #ddd',
                                                padding: '15px',
                                                borderRadius: '8px',
                                                textAlign: 'center'
                                            }}>

                                            <img
                                                src={plant.image}
                                                alt={plant.name}
                                                style={{
                                                    width: '100%',
                                                    height: '180px',
                                                    objectFit: 'cover'
                                                }}
                                            />

                                            <h3>{plant.name}</h3>
                                            <p>${plant.cost.toFixed(2)}</p>

                                            <button
                                                onClick={() => handleAddToCart(plant)}
                                                disabled={addedToCart}
                                                style={{
                                                    backgroundColor: addedToCart ? '#999' : '#4CAF50',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '10px 20px',
                                                    borderRadius: '5px',
                                                    cursor: addedToCart ? 'default' : 'pointer'
                                                }}
                                            >
                                                {addedToCart
                                                    ? 'Added to Cart'
                                                    : 'Add to Cart'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </div>
            ) : (
                <CartItem
                    onContinueShopping={handleContinueShopping}
                />
            )}
        </div>
    );
}

export default ProductList;
