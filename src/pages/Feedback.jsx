import { useState } from 'react';
import { Star, Send } from 'lucide-react';

const Feedback = () => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Mock API call
        console.log({ rating, comment });
    };

    if (submitted) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center', maxWidth: '600px' }}>
                <h1 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>Thank You! 💖</h1>
                <p>Your feedback helps us spread more love.</p>
                <button
                    onClick={() => { setSubmitted(false); setRating(0); setComment(''); }}
                    className="btn btn-outline"
                    style={{ marginTop: '2rem' }}
                >
                    Submit Another
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 1rem', maxWidth: '600px' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Feedback 💌</h1>
            <p style={{ textAlign: 'center', color: 'var(--color-text-light)', marginBottom: '3rem' }}>
                Tell us about your experience with SecretVal.
            </p>

            <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '1rem' }}>How was your experience?</label>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    style={{ background: 'transparent', border: 'none', padding: 0 }}
                                >
                                    <Star
                                        size={32}
                                        fill={star <= rating ? 'gold' : 'transparent'}
                                        color={star <= rating ? 'gold' : '#ddd'}
                                        style={{ transition: 'all 0.2s' }}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Your Review</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="What did you like? What can we improve?"
                            required
                            style={{ width: '100%', minHeight: '150px', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                        Submit Feedback <Send size={16} style={{ marginLeft: '8px' }} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Feedback;
