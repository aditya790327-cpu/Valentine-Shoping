import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            <section style={{
                textAlign: 'center',
                padding: '4rem 1rem',
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', maxWidth: '800px' }}>
                    Someone is thinking about you... 💌
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-light)', marginBottom: '2rem', maxWidth: '600px' }}>
                    Send a Valentine's gift anonymously. Add a secret message, a clue, or reveal yourself on Feb 14th.
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link to="/shop" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
                        Send an Anonymous Gift
                    </Link>
                    <button className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
                        How It Works
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;
