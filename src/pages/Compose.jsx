import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { gifts } from '../data/gifts';
import { Ghost, Eye, Clock } from 'lucide-react';

const Compose = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const giftId = parseInt(searchParams.get('giftId'));
    const gift = gifts.find(g => g.id === giftId);

    const [message, setMessage] = useState('');
    const [clue, setClue] = useState('');
    const [senderName, setSenderName] = useState('');
    const [anonymity, setAnonymity] = useState('fully_anonymous'); // fully_anonymous, timed_reveal, guess_reveal

    useEffect(() => {
        if (!gift) {
            navigate('/shop');
        }
    }, [gift, navigate]);

    const handleNext = () => {
        if (!message.trim()) {
            alert('Please write a message!');
            return;
        }

        const badWords = ['badword', 'abuse', 'hate', 'kill', 'stupid'];
        if (badWords.some(word => message.toLowerCase().includes(word))) {
            alert('Please keep the message kind and respectful (No abusive words allowed).');
            return;
        }

        if (anonymity !== 'fully_anonymous' && !senderName.trim()) {
            alert('You chose to reveal your identity later, so please provide your name!');
            return;
        }

        // Save to session storage
        sessionStorage.setItem('order_giftId', giftId);
        sessionStorage.setItem('order_message', message);
        sessionStorage.setItem('order_clue', clue);
        sessionStorage.setItem('order_senderName', senderName);
        sessionStorage.setItem('order_anonymity', anonymity);

        navigate('/receiver');
    };

    if (!gift) return null;

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Write your Secret Note ✍️</h1>
                <p style={{ color: 'var(--color-text-light)' }}>
                    You selected: <strong>{gift.name}</strong>. Now decide what to say.
                </p>
            </div>

            <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1fr' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Message Section */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Message (Max 300 chars)</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value.slice(0, 300))}
                            placeholder="e.g., Someone admires you from afar..."
                            style={{ width: '100%', minHeight: '120px', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit', resize: 'vertical' }}
                        />
                        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                            {message.length}/300
                        </div>
                    </div>

                    {/* Anonymity Settings */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '1rem' }}>Anonymity Level 🎭</label>
                        <div style={{ display: 'grid', gap: '1rem' }}>

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `2px solid ${anonymity === 'fully_anonymous' ? 'var(--color-primary)' : 'transparent'}`, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', cursor: 'pointer', transition: 'all 0.2s' }}>
                                <input
                                    type="radio"
                                    name="anonymity"
                                    checked={anonymity === 'fully_anonymous'}
                                    onChange={() => setAnonymity('fully_anonymous')}
                                    style={{ accentColor: 'var(--color-primary)' }}
                                />
                                <Ghost size={24} color="var(--color-text)" />
                                <div>
                                    <div style={{ fontWeight: '600' }}>Fully Anonymous</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Your identity is never revealed.</div>
                                </div>
                            </label>

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `2px solid ${anonymity === 'timed_reveal' ? 'var(--color-primary)' : 'transparent'}`, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', cursor: 'pointer', transition: 'all 0.2s' }}>
                                <input
                                    type="radio"
                                    name="anonymity"
                                    checked={anonymity === 'timed_reveal'}
                                    onChange={() => setAnonymity('timed_reveal')}
                                    style={{ accentColor: 'var(--color-primary)' }}
                                />
                                <Clock size={24} color="var(--color-text)" />
                                <div>
                                    <div style={{ fontWeight: '600' }}>Reveal on Feb 14</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Identity locked until Valentine's Day.</div>
                                </div>
                            </label>

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `2px solid ${anonymity === 'guess_reveal' ? 'var(--color-primary)' : 'transparent'}`, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', cursor: 'pointer', transition: 'all 0.2s' }}>
                                <input
                                    type="radio"
                                    name="anonymity"
                                    checked={anonymity === 'guess_reveal'}
                                    onChange={() => setAnonymity('guess_reveal')}
                                    style={{ accentColor: 'var(--color-primary)' }}
                                />
                                <Eye size={24} color="var(--color-text)" />
                                <div>
                                    <div style={{ fontWeight: '600' }}>Reveal if Guessed</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>They get to guess your name.</div>
                                </div>
                            </label>

                        </div>

                        {/* Sender Details (Conditional) */}
                        {anonymity !== 'fully_anonymous' && (
                            <div style={{ marginTop: '1.5rem', animation: 'fadeIn 0.3s' }}>
                                <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Your Name (For Reveal) <span style={{ color: 'red' }}>*</span></label>
                                <input
                                    type="text"
                                    value={senderName}
                                    onChange={(e) => setSenderName(e.target.value)}
                                    placeholder="e.g., Arpit"
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}
                                />
                            </div>
                        )}

                        {/* Clue Section - Only if not fully anonymous? Or always? Requirement said "Optional Clue". I'll keep it separate or put here. */}
                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Optional Clue 🕵️‍♀️</label>
                            <input
                                type="text"
                                value={clue}
                                onChange={(e) => setClue(e.target.value)}
                                placeholder="e.g., We met in first year"
                                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}
                            />
                        </div>

                    </div>

                    <button className="btn btn-primary" onClick={handleNext} style={{ padding: '1.25rem', fontSize: '1.1rem' }}>
                        Next: Receiver Details &rarr;
                    </button>

                </div>

                {/* Gift Preview */}
                <div>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', position: 'sticky', top: '100px' }}>
                        <img src={gift.image} alt={gift.name} style={{ width: '100%', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '0.5rem' }}>{gift.name}</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
                            <span>Total</span>
                            <span>₹{gift.price}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Compose;
