"use client";
import { useAuth } from '@/context/AuthContext';
import { mockRestaurants, mockUsers, mockOrders } from '@/lib/mockData';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            router.push('/admin/login');
        }
    }, [user, router]);

    if (!user) return null;

    return (
        <div className="container" style={{ padding: '40px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2rem' }}>Admin Dashboard</h1>
                <button onClick={logout} className="btn btn-outline">Logout</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Total Restaurants</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{mockRestaurants.length}</p>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Total Users</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{mockUsers.length}</p>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Total Orders</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{mockOrders.length}</p>
                </div>
            </div>

            <h2 style={{ marginBottom: '24px' }}>Registered Restaurants</h2>
            <div style={{ display: 'grid', gap: '16px' }}>
                {mockRestaurants.map(restaurant => (
                    <div key={restaurant.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <img src={restaurant.image} alt={restaurant.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                            <div>
                                <h3 style={{ fontSize: '1.1rem' }}>{restaurant.name}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{restaurant.cuisine}</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn btn-outline" style={{ fontSize: '0.9rem' }}>Edit</button>
                            <button className="btn btn-primary" style={{ fontSize: '0.9rem', background: '#dc2626' }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
