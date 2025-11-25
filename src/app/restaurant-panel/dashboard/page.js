"use client";
import { useAuth } from '@/context/AuthContext';
import { mockRestaurants, mockOrders } from '@/lib/mockData';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function RestaurantDashboard() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [myRestaurant, setMyRestaurant] = useState(null);

    useEffect(() => {
        if (!user || user.role !== 'restaurant') {
            router.push('/restaurant-panel/login');
            return;
        }
        const found = mockRestaurants.find(r => r.id === user.restaurantId);
        setMyRestaurant(found);
    }, [user, router]);

    if (!user || !myRestaurant) return null;

    return (
        <div className="container" style={{ padding: '40px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem' }}>{myRestaurant.name} Dashboard</h1>
                    <p style={{ color: 'var(--text-light)' }}>Manage your menu and orders</p>
                </div>
                <button onClick={logout} className="btn btn-outline">Logout</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                <div>
                    <h2 style={{ marginBottom: '24px' }}>Active Orders</h2>
                    <div style={{ display: 'grid', gap: '16px' }}>
                        {mockOrders.map(order => (
                            <div key={order.id} className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <h3 style={{ fontSize: '1.1rem' }}>Order #{order.id}</h3>
                                    <span className="badge badge-success">{order.status}</span>
                                </div>
                                <p style={{ marginBottom: '8px' }}><strong>Customer:</strong> {order.customer}</p>
                                <p style={{ marginBottom: '8px' }}><strong>Items:</strong> {order.items.join(", ")}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                                    <span style={{ fontWeight: 700 }}>Total: ₹{order.total}</span>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn btn-outline" style={{ fontSize: '0.8rem' }}>Reject</button>
                                        <button className="btn btn-primary" style={{ fontSize: '0.8rem' }}>Accept</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h2 style={{ fontSize: '1.5rem' }}>Menu Items</h2>
                        <button className="btn btn-primary" style={{ fontSize: '0.9rem' }}>+ Add New</button>
                    </div>
                    <div style={{ display: 'grid', gap: '16px' }}>
                        {myRestaurant.menu.map(item => (
                            <div key={item.id} className="card" style={{ padding: '16px' }}>
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>{item.name}</h4>
                                        <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>₹{item.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
