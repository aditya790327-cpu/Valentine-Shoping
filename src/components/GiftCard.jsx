import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GiftCard = ({ gift }) => {
    const navigate = useNavigate();

    const handleSelect = () => {
        // In a real app we would add to context/state here
        // For MVP flow, we just navigate to the next step with the gift ID
        navigate(`/compose?giftId=${gift.id}`);
    };

    return (
        <div style={{
            background: 'white',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.2s',
            cursor: 'pointer'
        }}
            className="gift-card"
            onClick={handleSelect}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{ height: '200px', overflow: 'hidden' }}>
                <img
                    src={gift.image}
                    alt={gift.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>
            <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>{gift.name}</h3>
                    <span style={{
                        background: 'var(--color-bg)',
                        color: 'var(--color-primary-dark)',
                        padding: '4px 8px',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: '600',
                        fontSize: '0.9rem'
                    }}>
                        ₹{gift.price}
                    </span>
                </div>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    {gift.description}
                </p>
                <button
                    className="btn btn-outline"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={(e) => {
                        e.stopPropagation();
                        handleSelect();
                    }}
                >
                    Select Gift <Plus size={16} style={{ marginLeft: '4px' }} />
                </button>
            </div>
        </div>
    );
};

export default GiftCard;
