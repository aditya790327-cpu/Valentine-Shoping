/* =========================================
   IMPORTS
   ========================================= */
import { Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const TodaysSpecial = () => {
    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000,
            animation: 'slideLeft 0.5s ease-out'
        }}>
            <div style={{
                background: 'white',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                width: '300px',
                border: '2px solid var(--color-primary)',
                overflow: 'hidden'
            }}>
                {/* =========================================
                    POPUP CONTENT (Permanent)
                   ========================================= */}
                <div style={{ padding: '1.5rem', textAlign: 'center' }}>

                    {/* --- Icon --- */}
                    <div style={{
                        background: 'var(--color-bg)',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1rem auto'
                    }}>
                        <Gift size={32} color="var(--color-primary)" />
                    </div>

                    {/* --- Text --- */}
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Today's Special! 🎁</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '1rem' }}>
                        <strong>Midnight Surprise Delivery</strong> is 50% OFF for the next hour!
                    </p>

                    {/* --- CTA --- */}
                    <Link
                        to="/shop"
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '0.9rem' }}
                    >
                        Order Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TodaysSpecial;
