"use client";
import { useState, useEffect, use } from 'react';
import { mockRestaurants } from '@/lib/mockData';
import Link from 'next/link';

export default function RestaurantPage({ params }) {
    // Unwrap params using React.use()
    const resolvedParams = use(params);
    const { id } = resolvedParams;

    const [restaurant, setRestaurant] = useState(null);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const found = mockRestaurants.find(r => r.id === parseInt(id));
        setRestaurant(found);

        // Load cart from local storage
        const storedCart = localStorage.getItem('cart');
        if (storedCart) setCart(JSON.parse(storedCart));
    }, [id]);

    const addToCart = (item) => {
        const newCart = [...cart, { ...item, restaurantId: restaurant.id, restaurantName: restaurant.name }];
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        alert(`${item.name} added to cart!`);
    };

    if (!restaurant) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;

    return (
        <div>
            <header className="header">
                <div className="container nav-flex">
                    <Link href="/" className="logo">zomato</Link>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Link href="/cart" className="btn btn-primary">Cart ({cart.length})</Link>
                    </div>
                </div>
            </header>

            <div className="container" style={{ padding: '40px 20px' }}>
                <div style={{ marginBottom: '32px' }}>
                    <div style={{ height: '300px', overflow: 'hidden', borderRadius: '16px', marginBottom: '24px', position: 'relative' }}>
                        <img src={restaurant.image} alt={restaurant.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '40px 20px 20px', color: 'white' }}>
                            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '8px' }}>{restaurant.name}</h1>
                            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>{restaurant.cuisine}</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center', padding: '0 8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className="badge badge-success" style={{ fontSize: '1.1rem', padding: '6px 10px' }}>{restaurant.rating} ★</span>
                            <span style={{ color: 'var(--text-light)', fontWeight: 500 }}>Dining Ratings</span>
                        </div>
                        <span style={{ color: 'var(--border)' }}>|</span>
                        <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{restaurant.deliveryTime} Delivery</span>
                        <span style={{ color: 'var(--border)' }}>|</span>
                        <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{restaurant.priceForTwo} for two</span>
                    </div>
                </div>

                <h2 style={{ fontSize: '1.8rem', marginBottom: '24px', fontWeight: 600 }}>Order Online</h2>
                <div style={{ display: 'grid', gap: '24px', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))' }}>
                    {restaurant.menu.map(item => (
                        <div key={item.id} className="card" style={{ display: 'flex', gap: '16px', padding: '16px', alignItems: 'center', border: '1px solid var(--border)', boxShadow: 'none' }}>
                            <div style={{ width: '120px', height: '120px', flexShrink: 0, borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <button
                                    onClick={() => addToCart(item)}
                                    className="btn"
                                    style={{
                                        position: 'absolute',
                                        bottom: '8px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: 'white',
                                        color: 'var(--primary)',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                                        padding: '6px 16px',
                                        fontSize: '0.9rem',
                                        fontWeight: 700
                                    }}>
                                    ADD
                                </button>
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '4px', fontWeight: 600 }}>{item.name}</h3>
                                <p style={{ fontWeight: 600, marginBottom: '8px', fontSize: '1rem' }}>₹{item.price}</p>
                                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
