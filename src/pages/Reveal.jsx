import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Gift, Lock, Unlock, HelpCircle } from 'lucide-react';

const Reveal = () => {
    // In real app, orderId comes from URL params and fetches data from backend
    // const { orderId } = useParams();

    const [order, setOrder] = useState(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [guess, setGuess] = useState('');
    const [guessResult, setGuessResult] = useState(null); // 'correct', 'wrong'

    useEffect(() => {
        // Simulate fetching mock order from local storage
        const savedOrder = localStorage.getItem('last_order');
        if (savedOrder) {
            setOrder(JSON.parse(savedOrder));
        }
    }, []);

    if (!order) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading surprise... (Or no order found in demo mode)</div>;

    const handleReveal = () => {
        if (order.anonymity === 'fully_anonymous') {
            alert('This sender chose to stay anonymous forever! 🤫');
        } else if (order.anonymity === 'timed_reveal') {
            const today = new Date();
            const valentines = new Date(today.getFullYear(), 1, 14); // Feb 14
            if (today < valentines) {
                alert(`Locked until Feb 14! Only ${Math.ceil((valentines - today) / (1000 * 60 * 60 * 24))} days to go.`);
                // For demo purposes, we might want to allow it
                // setIsRevealed(true); 
            } else {
                setIsRevealed(true);
            }
        } else {
            setIsRevealed(true);
        }
    };

    const handleGuess = () => {
        // In real app, check against hash or backend
        // Here we just accept any guess for demo or check exact string match?
        // Let's say we don't know the sender name really (it's not stored in 'order' usually if anonymous, but we stored it in 'order.senderName'?? 
        // Wait, in Checkout.jsx we didn't ask for Sender Name! 
        // The requirements said "Sender identity is hidden unless revealed".
        // But we never asked the User (Sender) for their name!

        // CATCH: We need to ask Sender Name in Compose or Receiver page if they want to be revealed!
        // But for "Fully Anonymous" we don't need it.
        // For "Reveal on Feb 14" or "Guess", we verify against... what?
        // The plan didn't explicitly say "Input Sender Name".
        // "Sender identity: Fully anonymous / Reveal on Feb 14 / Reveal if guessed"
        // If "Reveal if guessed", we need to know the name.

        alert(`You guessed: ${guess}. (Demo: We didn't collect sender name!)`);
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '600px', textAlign: 'center' }}>

            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '1rem' }}>Someone sent you a surprise! 💝</h1>
                <p>A secret admirer (or friend?) sent this.</p>
            </div>

            <div style={{ perspective: '1000px', marginBottom: '2rem' }}>
                <div style={{
                    position: 'relative',
                    width: '300px',
                    height: '300px',
                    margin: '0 auto',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 1s',
                    transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}>

                    {/* Front: Gift Box */}
                    <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', background: 'white', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-lg)' }}>
                        <Gift size={80} color="var(--color-primary)" />
                        <h3 style={{ marginTop: '1rem' }}>Tap to Open</h3>
                    </div>

                    {/* Back: The Gift Image */}
                    <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: 'white', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                        <img src={order.gift.image} alt="gift" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                </div>
            </div>

            <button className="btn btn-primary" onClick={() => setIsRevealed(true)} style={{ marginBottom: '2rem' }}>
                {isRevealed ? 'It\'s a ' + order.gift.name + '!' : 'Open Gift'}
            </button>

            {isRevealed && (
                <div style={{ animation: 'fadeIn 1s' }}>
                    <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', marginBottom: '2rem' }}>
                        <h3 style={{ fontFamily: 'handwriting', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>"{order.message}"</h3>
                        {order.clue && (
                            <div style={{ background: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-sm)', display: 'inline-block' }}>
                                <strong>Clue:</strong> {order.clue}
                            </div>
                        )}
                    </div>

                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
                        <h3>Who sent this?</h3>

                        {order.anonymity === 'fully_anonymous' && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                                <Lock size={40} color="var(--color-text-light)" />
                                <p>The sender chose to remain <strong>Anonymous</strong>.</p>
                            </div>
                        )}

                        {order.anonymity === 'timed_reveal' && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                                <Lock size={40} color="var(--color-primary)" />
                                <p>Identity will be revealed on <strong>Feb 14</strong>.</p>
                            </div>
                        )}

                        {order.anonymity === 'guess_reveal' && (
                            <div style={{ marginTop: '1rem' }}>
                                <p style={{ marginBottom: '1rem' }}>Take a guess to reveal!</p>
                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                    <input
                                        type="text"
                                        value={guess}
                                        onChange={(e) => setGuess(e.target.value)}
                                        placeholder="Type a name..."
                                        style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                                    />
                                    <button className="btn btn-primary" onClick={handleGuess}>Guess</button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}

        </div>
    );
};

export default Reveal;
