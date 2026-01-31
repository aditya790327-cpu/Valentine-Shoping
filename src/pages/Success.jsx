import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Success = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center', maxWidth: '600px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <Heart size={80} fill="var(--color-primary)" stroke="none" style={{ animation: 'bounce 1s infinite alternate' }} />
            </div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>Order Confirmed! 🎉</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', marginBottom: '2rem' }}>
                Your secret surprise is on its way. We'll notify you once it's delivered (without revealing your identity).
            </p>

            <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', border: '1px dashed var(--color-primary)' }}>
                <p><strong>Your Secret is Safe 🤫</strong></p>
                <p style={{ fontSize: '0.9rem' }}>We will never reveal your name unless you chose to reveal it.</p>

                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                    <p style={{ fontSize: '0.8rem', color: '#888' }}>DEMO ONLY:</p>
                    <Link to="/reveal" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                        Simulate Receiver View (Open Gift)
                    </Link>
                </div>
            </div>

            <Link to="/" className="btn btn-outline">
                Back to Home
            </Link>
        </div>
    );
};

export default Success;
