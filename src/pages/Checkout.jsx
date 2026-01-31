import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gifts } from '../data/gifts';
import { ShieldCheck } from 'lucide-react';

const Checkout = () => {
    const navigate = useNavigate();
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
        // Retrieve data from session
        const giftId = parseInt(sessionStorage.getItem('order_giftId'));
        const gift = gifts.find(g => g.id === giftId);

        if (!gift) {
            navigate('/shop');
            return;
        }

        setOrderDetails({
            gift,
            message: sessionStorage.getItem('order_message'),
            clue: sessionStorage.getItem('order_clue'),
            anonymity: sessionStorage.getItem('order_anonymity'),
            receiverName: sessionStorage.getItem('order_receiverName'),
            receiverContact: sessionStorage.getItem('order_receiverContact'),
            address: sessionStorage.getItem('order_address'),
            deliveryDate: sessionStorage.getItem('order_deliveryDate'),
            packagingName: sessionStorage.getItem('order_packagingName'),
            packagingCost: parseInt(sessionStorage.getItem('order_packagingCost') || 0),
            messageCost: parseInt(sessionStorage.getItem('order_messageCost') || 0),
        });
    }, [navigate]);

    const handlePayment = () => {
        // Simulate Payment
        alert('Payment Successful! Order Placed. 🎉');
        localStorage.setItem('last_order', JSON.stringify(orderDetails));
        navigate('/success');
    };

    if (!orderDetails) return <div>Loading...</div>;

    const deliveryCost = orderDetails.deliveryDate === 'midnight' ? 100 : 0;
    const total = orderDetails.gift.price + deliveryCost + orderDetails.packagingCost + orderDetails.messageCost;

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Review & Pay 💳</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>

                {/* Order Summary */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Delivery To</h3>
                        <p><strong>{orderDetails.receiverName}</strong></p>
                        <p>{orderDetails.address}</p>
                        <p style={{ color: 'var(--color-text-light)', marginTop: '0.5rem' }}>Contact: {orderDetails.receiverContact}</p>
                    </div>

                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Message & Packaging</h3>

                        {orderDetails.message ? (
                            <>
                                <p style={{ fontStyle: 'italic', color: 'var(--color-text-light)' }}>"{orderDetails.message}"</p>
                                {orderDetails.messageCost > 0 && <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>(Long message charge applied)</span>}
                            </>
                        ) : (
                            <p style={{ fontStyle: 'italic', color: 'var(--color-text-light)' }}>No message added.</p>
                        )}

                        <div style={{ marginTop: '1rem', borderTop: '1px dashed var(--color-border)', paddingTop: '0.5rem' }}>
                            <p><strong>Packing:</strong> {orderDetails.packagingName}</p>
                        </div>

                        {orderDetails.clue && (
                            <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}><strong>Clue:</strong> {orderDetails.clue}</p>
                        )}
                        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-primary)' }}>
                            <strong>Mode:</strong> {orderDetails.anonymity.replace('_', ' ').toUpperCase()}
                        </div>
                    </div>

                </div>

                {/* Payment & Totals */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <img src={orderDetails.gift.image} alt="gift" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                            <div>
                                <h4 style={{ margin: 0 }}>{orderDetails.gift.name}</h4>
                                <p style={{ margin: 0, color: 'var(--color-text-light)' }}>Qty: 1</p>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Item Price</span>
                                <span>₹{orderDetails.gift.price}</span>
                            </div>
                            {orderDetails.messageCost > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Message Print</span>
                                    <span>₹{orderDetails.messageCost}</span>
                                </div>
                            )}
                            {orderDetails.packagingCost > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Packaging ({orderDetails.packagingName})</span>
                                    <span>₹{orderDetails.packagingCost}</span>
                                </div>
                            )}
                            {deliveryCost > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Midnight Delivery</span>
                                    <span>₹{deliveryCost}</span>
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem', marginTop: '0.5rem', color: 'var(--color-primary-dark)' }}>
                                <span>Total</span>
                                <span>₹{total}</span>
                            </div>
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={handlePayment}
                            style={{ width: '100%', marginTop: '1.5rem', padding: '1rem' }}
                        >
                            Pay ₹{total} securely 🔒
                        </button>

                        <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.8rem', color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <ShieldCheck size={16} /> Secure Payment Logic
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Checkout;
