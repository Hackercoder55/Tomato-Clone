"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const [cart, setCart] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) setCart(JSON.parse(storedCart));
    }, []);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('cart');
    };

    const placeOrder = () => {
        if (cart.length === 0) return;
        alert("Order placed successfully! (This is a mock)");
        clearCart();
        router.push('/');
    };

    return (
        <div className="container" style={{ padding: '40px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <Link href="/" className="btn btn-outline" style={{ padding: '8px 16px' }}>← Back</Link>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>Your Cart</h1>
            </div>

            {cart.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '80px 20px', border: 'none', boxShadow: 'none', background: 'transparent' }}>
                    <img src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png" alt="Empty Cart" style={{ width: '200px', marginBottom: '24px', opacity: 0.8 }} />
                    <h2 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>Your cart is empty</h2>
                    <p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>You can go to home page to view more restaurants</p>
                    <Link href="/" className="btn btn-primary">See Restaurants Near You</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                    <div style={{ display: 'grid', gap: '16px', alignContent: 'start' }}>
                        {cart.map((item, index) => (
                            <div key={index} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ width: '16px', height: '16px', border: '2px solid #24963f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <div style={{ width: '8px', height: '8px', background: '#24963f', borderRadius: '50%' }}></div>
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.name}</h3>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>from {item.restaurantName}</p>
                                    </div>
                                </div>
                                <span style={{ fontWeight: 600 }}>₹{item.price}</span>
                            </div>
                        ))}
                    </div>

                    <div className="card" style={{ height: 'fit-content', position: 'sticky', top: '100px' }}>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '24px', fontWeight: 600 }}>Bill Details</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: 'var(--text-light)' }}>
                            <span>Item Total</span>
                            <span>₹{total}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: 'var(--text-light)' }}>
                            <span>Delivery Fee</span>
                            <span>₹40</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: 'var(--text-light)' }}>
                            <span>Govt Taxes & Restaurant Charges</span>
                            <span>₹{Math.round(total * 0.05)}</span>
                        </div>
                        <hr style={{ margin: '16px 0', borderColor: 'var(--border)' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-main)' }}>
                            <span>To Pay</span>
                            <span>₹{total + 40 + Math.round(total * 0.05)}</span>
                        </div>
                        <button onClick={placeOrder} className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1.1rem' }}>Place Order</button>
                        <button onClick={clearCart} className="btn btn-outline" style={{ width: '100%', marginTop: '12px', border: 'none', color: 'var(--primary)' }}>Clear Cart</button>
                    </div>
                </div>
            )}
        </div>
    );
}
