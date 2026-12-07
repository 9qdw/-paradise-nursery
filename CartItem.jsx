import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const calculateTotalAmount = () => {
        return cartItems.reduce(
            (total, item) => total + item.cost * item.quantity,
            0
        );
    };

    const calculateTotalCost = (item) => {
        return item.cost * item.quantity;
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({
            name: item.name,
            quantity: item.quantity + 1
        }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity - 1
            }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    const handleCheckout = () => {
        alert('Coming Soon!');
    };

    const handleContinueShopping = () => {
        onContinueShopping();
    };

    return (
        <div className="cart-container" style={{
            padding: '30px',
            maxWidth: '900px',
            margin: 'auto'
        }}>
            <h1>Shopping Cart</h1>

            <h2 className="total-cart-amount">
                Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
            </h2>

            {cartItems.length === 0 && (
                <p>Your shopping cart is empty.</p>
            )}

            {cartItems.map(item => (
                <div className="cart-item"
                    key={item.name}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '25px',
                        borderBottom: '1px solid #ddd',
                        padding: '20px'
                    }}>

                    <img
                        src={item.image}
                        alt={item.name}
                        style={{
                            width: '150px',
                            height: '150px',
                            objectFit: 'cover',
                            borderRadius: '8px'
                        }}
                    />

                    <div className="cart-item-details">
                        <h3>{item.name}</h3>

                        <p>Unit Price: ${item.cost.toFixed(2)}</p>

                        <div className="quantity-controls">
                            <button onClick={() => handleDecrement(item)}>
                                -
                            </button>

                            <span style={{ margin: '0 15px' }}>
                                {item.quantity}
                            </span>

                            <button onClick={() => handleIncrement(item)}>
                                +
                            </button>
                        </div>

                        <p>
                            Total Cost: ${calculateTotalCost(item).toFixed(2)}
                        </p>

                        <button
                            onClick={() => handleRemove(item)}
                            style={{
                                backgroundColor: '#d32f2f',
                                color: 'white',
                                border: 'none',
                                padding: '8px 16px',
                                borderRadius: '5px',
                                cursor: 'pointer'
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}

            <div className="cart-buttons" style={{
                display: 'flex',
                gap: '20px',
                marginTop: '30px'
            }}>
                <button
                    className="get-started-button"
                    onClick={handleContinueShopping}
                >
                    Continue Shopping
                </button>

                <button
                    className="get-started-button"
                    onClick={handleCheckout}
                >
                    Checkout
                </button>
            </div>
        </div>
    );
}

export default CartItem;
