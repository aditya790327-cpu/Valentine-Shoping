/* =========================================
   IMPORTS
   ========================================= */
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Ghost, Eye, Clock } from 'lucide-react';

/* --- Data --- */
import { gifts } from '../data/gifts';

const Compose = () => {
    // --- Routing & Params ---
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const giftId = parseInt(searchParams.get('giftId'));
    const gift = gifts.find(g => g.id === giftId);

    // --- State ---
    const [message, setMessage] = useState('');
    const [clue, setClue] = useState('');
    const [senderName, setSenderName] = useState('');
    const [anonymity, setAnonymity] = useState('fully_anonymous');
    const [packaging, setPackaging] = useState('simple'); // simple, heart_poly, premium_box

    // --- Effects ---
    useEffect(() => {
        if (!gift) {
            navigate('/shop');
        }
    }, [gift, navigate]);

    // --- Constants & Calculations ---
    const FREE_MSG_LIMIT = 200;
    const LONG_MSG_COST = 10;
    const messageCost = message.length > FREE_MSG_LIMIT ? LONG_MSG_COST : 0;

    const packagingOptions = [
        { id: 'simple', name: 'Simple Wrap', price: 0, icon: '📦' },
        { id: 'heart_poly', name: 'Red Heart Polythene', price: 20, icon: '❤️' },
        { id: 'premium_box', name: 'Premium Valentine Box', price: 99, icon: '🎁' }
    ];

    const selectedPackaging = packagingOptions.find(p => p.id === packaging);

    // --- Handlers ---
    const handleNext = () => {
        // Message Validation (Profanity Check)
        if (message.trim()) {
            const badWords = ['badword', 'abuse', 'hate', 'kill', 'stupid']; // Simple mock list
            if (badWords.some(word => message.toLowerCase().includes(word))) {
                alert('Please keep the message kind and respectful (No abusive words allowed).');
                return;
            }
        }

        // Anonymity Validation
        if (anonymity !== 'fully_anonymous' && !senderName.trim()) {
            alert('You chose to reveal your identity later, so please provide your name!');
            return;
        }

        // Save to Session Storage
        sessionStorage.setItem('order_giftId', giftId);
        sessionStorage.setItem('order_message', message);
        sessionStorage.setItem('order_clue', clue);
        sessionStorage.setItem('order_senderName', senderName);
        sessionStorage.setItem('order_anonymity', anonymity);

        sessionStorage.setItem('order_packagingId', packaging);
        sessionStorage.setItem('order_packagingName', selectedPackaging.name);
        sessionStorage.setItem('order_packagingCost', selectedPackaging.price);
        sessionStorage.setItem('order_messageCost', messageCost);

        navigate('/receiver');
    };

    if (!gift) return null;

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            {/* Header */}
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Personalize & Wrap 🎀</h1>
                <p style={{ color: 'var(--color-text-light)' }}>
                    You selected: <strong>{gift.name}</strong>.
                </p>
            </div>

            <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1fr' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* --- Message Section --- */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ fontWeight: '600' }}>Message (Optional)</label>
                            <span style={{ fontSize: '0.85rem', color: messageCost > 0 ? 'var(--color-error)' : 'var(--color-success)' }}>
                                {message.length > FREE_MSG_LIMIT ? `+₹${LONG_MSG_COST} (Printing Charge)` : 'Free Printing'}
                            </span>
                        </div>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Write a sweet note... (We'll print and paste it on the gift!)"
                            style={{ width: '100%', minHeight: '120px', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit', resize: 'vertical' }}
                        />
                        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                            {message.length} chars {message.length > FREE_MSG_LIMIT && '(Long message charge applied)'}
                        </div>
                    </div>

                    {/* --- Packaging Selection --- */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '1rem' }}>Choose Packaging 🛍️</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                            {packagingOptions.map(opt => (
                                <div
                                    key={opt.id}
                                    onClick={() => setPackaging(opt.id)}
                                    style={{
                                        border: `2px solid ${packaging === opt.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        padding: '1rem',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        background: packaging === opt.id ? 'var(--color-bg)' : 'transparent',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{opt.icon}</div>
                                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{opt.name}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>
                                        {opt.price === 0 ? 'Free' : `+₹${opt.price}`}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* --- Anonymity Settings --- */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '1rem' }}>Anonymity Level 🎭</label>
                        <div style={{ display: 'grid', gap: '1rem' }}>

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `2px solid ${anonymity === 'fully_anonymous' ? 'var(--color-primary)' : 'transparent'}`, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', cursor: 'pointer' }}>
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

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `2px solid ${anonymity === 'timed_reveal' ? 'var(--color-primary)' : 'transparent'}`, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', cursor: 'pointer' }}>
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

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `2px solid ${anonymity === 'guess_reveal' ? 'var(--color-primary)' : 'transparent'}`, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)', cursor: 'pointer' }}>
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

                {/* --- Sidebar: Gift Preview --- */}
                <div>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', position: 'sticky', top: '100px' }}>
                        <img src={gift.image} alt={gift.name} style={{ width: '100%', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '0.5rem' }}>{gift.name}</h3>

                        <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Item Price</span>
                                <span>₹{gift.price}</span>
                            </div>
                            {messageCost > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-light)' }}>
                                    <span>Long Message Print</span>
                                    <span>+₹{messageCost}</span>
                                </div>
                            )}
                            {selectedPackaging.price > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-light)' }}>
                                    <span>{selectedPackaging.name}</span>
                                    <span>+₹{selectedPackaging.price}</span>
                                </div>
                            )}
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', marginTop: '0.5rem', color: 'var(--color-primary-dark)' }}>
                                <span>Estimated Total</span>
                                <span>₹{gift.price + messageCost + selectedPackaging.price}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Compose;
