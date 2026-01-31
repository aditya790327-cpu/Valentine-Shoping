/* =========================================
   IMPORTS
   ========================================= */
import { Link } from 'react-router-dom';

/* --- Data --- */
import { gifts } from '../data/gifts';

/* --- Components --- */
import GiftCard from '../components/GiftCard';
import TodaysSpecial from '../components/TodaysSpecial';

const Home = () => {
    return (
        <div>
            {/* =========================================
                BACKGROUND ANIMATION
               ========================================= */}
            <div className="floating-hearts-container">
                {/* 15 Animated Hearts */}
                {Array.from({ length: 15 }).map((_, i) => (
                    <div key={i} className="heart"></div>
                ))}
            </div>

            {/* =========================================
                POPUP (Home Only)
               ========================================= */}
            <TodaysSpecial />

            {/* =========================================
                HERO SECTION
               ========================================= */}
            <section style={{
                textAlign: 'center',
                padding: '4rem 1rem',
                minHeight: '70vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', maxWidth: '800px', textShadow: '0 2px 4px rgba(255,255,255,0.5)' }}>
                    Someone is thinking about you... 💌
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-light)', marginBottom: '2rem', maxWidth: '600px' }}>
                    Send a Valentine's gift anonymously. Add a secret message, a clue, or reveal yourself on Feb 14th.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Link to="/shop" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
                        Send an Anonymous Gift
                    </Link>
                    <button className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '16px 32px', background: 'rgba(255,255,255,0.8)' }}>
                        How It Works
                    </button>
                </div>
            </section>

            {/* =========================================
                RECOMMENDATIONS SECTION
               ========================================= */}
            <section className="container" style={{ padding: '4rem 1rem', position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Trending Surprises 💖</h2>
                    <p style={{ color: 'var(--color-text-light)' }}>Top choices for your secret valentine.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {gifts.map(gift => (
                        <GiftCard key={gift.id} gift={gift} />
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <Link to="/shop" className="btn btn-outline" style={{ padding: '12px 32px' }}>
                        View All Gifts
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
