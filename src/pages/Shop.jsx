import { gifts } from '../data/gifts';
import GiftCard from '../components/GiftCard';

const Shop = () => {
    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ marginBottom: '1rem' }}>Pick a Gift 🎁</h1>
                <p style={{ color: 'var(--color-text-light)' }}>
                    Choose a Valentine's surprise. You can add your anonymous message in the next step.
                </p>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {gifts.map(gift => (
                    <GiftCard key={gift.id} gift={gift} />
                ))}
            </div>
        </div>
    );
};

export default Shop;
