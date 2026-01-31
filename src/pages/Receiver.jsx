import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Receiver = () => {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [contact, setContact] = useState(''); // Email or Phone
    const [address, setAddress] = useState('');
    const [deliveryDate, setDeliveryDate] = useState('standard'); // standard, midnight

    const handleNext = () => {
        if (!name || !contact || !address) {
            alert('Please fill in all details!');
            return;
        }

        sessionStorage.setItem('order_receiverName', name);
        sessionStorage.setItem('order_receiverContact', contact);
        sessionStorage.setItem('order_address', address);
        sessionStorage.setItem('order_deliveryDate', deliveryDate);

        navigate('/checkout');
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '600px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Where should we send it? 🚚</h1>
                <p style={{ color: 'var(--color-text-light)' }}>
                    We need their details to deliver the surprise.
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>

                <div>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Receiver's Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Phone Number or Email</label>
                    <input
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 98765..."
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}
                    />
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                        We'll send them a notification (without revealing you).
                    </p>
                </div>

                <div>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Delivery Address</label>
                    <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street, City, Pincode..."
                        style={{ width: '100%', minHeight: '100px', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Delivery Timing</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button
                            onClick={() => setDeliveryDate('standard')}
                            style={{
                                padding: '1rem',
                                border: `2px solid ${deliveryDate === 'standard' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                borderRadius: 'var(--radius-sm)',
                                background: deliveryDate === 'standard' ? 'var(--color-bg)' : 'white',
                                fontWeight: '600'
                            }}
                        >
                            Standard Delivery
                            <div style={{ fontSize: '0.8rem', fontWeight: 'normal', color: 'var(--color-text-light)' }}>Anytime on Feb 14</div>
                        </button>
                        <button
                            onClick={() => setDeliveryDate('midnight')}
                            style={{
                                padding: '1rem',
                                border: `2px solid ${deliveryDate === 'midnight' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                borderRadius: 'var(--radius-sm)',
                                background: deliveryDate === 'midnight' ? 'var(--color-bg)' : 'white',
                                fontWeight: '600'
                            }}
                        >
                            Midnight Surprise 🌙
                            <div style={{ fontSize: '0.8rem', fontWeight: 'normal', color: 'var(--color-text-light)' }}>+ ₹100</div>
                        </button>
                    </div>
                </div>

                <button className="btn btn-primary" onClick={handleNext} style={{ padding: '1rem', fontSize: '1.1rem', marginTop: '1rem' }}>
                    Proceed to Payment &rarr;
                </button>

            </div>
        </div>
    );
};

export default Receiver;
