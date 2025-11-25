"use client";
import { useState } from 'react';
import Link from 'next/link';
import { mockRestaurants } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';

export default function Home() {
    const { user, logout } = useAuth();
    const [search, setSearch] = useState("");

    const filteredRestaurants = mockRestaurants.filter(r =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <header className="header">
                <div className="container nav-flex">
                    <div className="logo">zomato</div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {!user ? (
                            <>
                                <Link href="/login" className="btn btn-outline" style={{ border: 'none', fontSize: '1.1rem' }}>Log in</Link>
                                <Link href="/login" className="btn btn-outline" style={{ border: 'none', fontSize: '1.1rem' }}>Sign up</Link>
                                <Link href="/admin/login" className="btn btn-outline" style={{ fontSize: '0.9rem', opacity: 0.7 }}>Admin</Link>
                                <Link href="/restaurant-panel/login" className="btn btn-outline" style={{ fontSize: '0.9rem', opacity: 0.7 }}>Restaurant</Link>
                            </>
                        ) : (
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <span style={{ fontWeight: 600 }}>{user.name}</span>
                                {user.role === 'admin' && <Link href="/admin/dashboard" className="btn btn-primary">Dashboard</Link>}
                                {user.role === 'restaurant' && <Link href="/restaurant-panel/dashboard" className="btn btn-primary">Dashboard</Link>}
                                <button onClick={logout} className="btn btn-outline">Logout</button>
                            </div>
                        )}
                        <Link href="/cart" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>Cart</span>
                        </Link>
                    </div>
                </div>
            </header>

            <div className="hero-section">
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', fontWeight: 800 }}>Zomato</h1>
                <p style={{ fontSize: '1.5rem', marginBottom: '32px', opacity: 0.9 }}>Discover the best food & drinks in your city</p>
                <div style={{ background: 'white', padding: '10px', borderRadius: '12px', width: '100%', maxWidth: '700px', display: 'flex', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                    <span style={{ padding: '0 16px', color: '#888', fontSize: '1.2rem' }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search for restaurant, cuisine or a dish"
                        className="input-field"
                        style={{ border: 'none', boxShadow: 'none', fontSize: '1.1rem', padding: '8px' }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="container" style={{ paddingBottom: '60px' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '32px', fontWeight: 600, color: '#333' }}>Top Restaurants in your city</h2>
                <div className="grid-restaurants">
                    {filteredRestaurants.map(restaurant => (
                        <Link href={`/restaurant/${restaurant.id}`} key={restaurant.id} className="card animate-fade-in" style={{ padding: 0, overflow: 'hidden', border: 'none' }}>
                            <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                                <img src={restaurant.image} alt={restaurant.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }} />
                                <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700 }}>
                                    {restaurant.deliveryTime}
                                </div>
                            </div>
                            <div style={{ padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1c1c1c' }}>{restaurant.name}</h3>
                                    <span className="badge badge-success" style={{ fontSize: '0.9rem' }}>{restaurant.rating} ★</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-light)', fontSize: '0.95rem' }}>
                                    <p style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '60%' }}>{restaurant.cuisine}</p>
                                    <span>{restaurant.priceForTwo} for two</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
