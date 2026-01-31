import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';

import Compose from './pages/Compose';
import Receiver from './pages/Receiver';
import Checkout from './pages/Checkout';
import Success from './pages/Success';

import Reveal from './pages/Reveal';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/compose" element={<Compose />} />
            <Route path="/receiver" element={<Receiver />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/reveal" element={<Reveal />} />
          </Routes>
        </main>
        <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
          <p>By SecretVal 💘 &copy; {new Date().getFullYear()}</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', opacity: 0.7 }}>
            This service is for users 18+ only. Please gift responsibly.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
