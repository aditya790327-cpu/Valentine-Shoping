/* =========================================
   IMPORTS
   ========================================= */
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Heart } from 'lucide-react';

const Chatbot = () => {
    // --- State ---
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm Cupid Bot 💘. Need help hiding your identity or picking a gift?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    // --- Effects ---
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // --- Handlers ---
    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Add user message
        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simple Auto-Response Logic (Mock AI)
        setTimeout(() => {
            let botResponse = "I'm just a demo cupid! I can't answer that yet. 🤭";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes('anonymous') || lowerInput.includes('hide')) {
                botResponse = "We have 3 modes: Fully Anonymous, Reveal on Feb 14, or Guess Reveal! 🕵️‍♀️";
            } else if (lowerInput.includes('delivery') || lowerInput.includes('time')) {
                botResponse = "We offer Standard Delivery (Anytime Feb 14) and Midnight Surprise (+₹100). 🌙";
            } else if (lowerInput.includes('price') || lowerInput.includes('cost')) {
                botResponse = "Gifts start from ₹49! Packaging and long messages needed extra love (and rupees). 💸";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponse = "Hey there! Ready to send some love? 💖";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
        }, 1000);
    };

    return (
        <div style={{ position: 'fixed', bottom: '2rem', left: '2rem', zIndex: 1000 }}>

            {/* =========================================
                CHAT WINDOW
               ========================================= */}
            {isOpen && (
                <div style={{
                    width: '320px',
                    height: '450px',
                    background: 'white',
                    borderRadius: 'var(--radius-md) var(--radius-md) 0 var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    marginBottom: '1rem',
                    overflow: 'hidden',
                    border: '1px solid var(--color-border)',
                    animation: 'slideUp 0.3s ease-out'
                }}>
                    {/* --- Header --- */}
                    <div style={{ background: 'var(--color-primary)', color: 'white', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Heart fill="white" stroke="none" size={20} />
                        <span style={{ fontWeight: '600' }}>Cupid Bot</span>
                        <button onClick={() => setIsOpen(false)} style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'white' }}>
                            <X size={20} />
                        </button>
                    </div>

                    {/* --- Messages Body --- */}
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f9f9f9' }}>
                        {messages.map(msg => (
                            <div key={msg.id} style={{
                                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                maxWidth: '80%',
                                padding: '0.75rem 1rem',
                                borderRadius: '1rem',
                                background: msg.sender === 'user' ? 'var(--color-primary)' : 'white',
                                color: msg.sender === 'user' ? 'white' : 'var(--color-text)',
                                boxShadow: 'var(--shadow-sm)',
                                borderBottomRightRadius: msg.sender === 'user' ? '4px' : '1rem',
                                borderBottomLeftRadius: msg.sender === 'bot' ? '4px' : '1rem',
                                fontSize: '0.9rem'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* --- Input Area --- */}
                    <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid #eee', display: 'flex', gap: '0.5rem', background: 'white' }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask me anything..."
                            style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', fontSize: '0.9rem' }}
                        />
                        <button type="submit" style={{ background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Send size={16} />
                        </button>
                    </form>
                </div>
            )}

            {/* =========================================
                TOGGLE BUTTON
               ========================================= */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        boxShadow: 'var(--shadow-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <div style={{ position: 'relative' }}>
                        <MessageCircle size={32} />
                        <span style={{
                            position: 'absolute',
                            top: -5,
                            right: -5,
                            width: '12px',
                            height: '12px',
                            background: '#4ade80',
                            borderRadius: '50%',
                            border: '2px solid var(--color-primary)'
                        }} />
                    </div>
                </button>
            )}
        </div>
    );
};

export default Chatbot;
