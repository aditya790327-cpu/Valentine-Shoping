/* =========================================
   IMPORTS
   ========================================= */
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

/* --- Context --- */
import { AuthProvider } from './context/AuthContext';

/* --- Components --- */
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';

/* --- Pages --- */
import Home from './pages/Home';
import Shop from './pages/Shop';
import Compose from './pages/Compose';
import Receiver from './pages/Receiver';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import Reveal from './pages/Reveal';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Feedback from './pages/Feedback';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

          {/* --- Navigation --- */}
          <Navbar />

          {/* --- Main Content Area --- */}
          <main style={{ flex: 1 }}>
            <Routes>
              {/* Core Flows */}
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />

              {/* Order Flow */}
              <Route path="/compose" element={<Compose />} />
              <Route path="/receiver" element={<Receiver />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />

              {/* Recipient View */}
              <Route path="/reveal" element={<Reveal />} />

              {/* Auth & Support */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/feedback" element={<Feedback />} />
            </Routes>
          </main>

          {/* --- Global Floating Components --- */}
          <Chatbot />

          {/* --- Footer --- */}
          <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
            <p>By SecretVal 💘 &copy; {new Date().getFullYear()}</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', opacity: 0.7 }}>
              This service is for users 18+ only. Please gift responsibly.
            </p>
            <div style={{ marginTop: '1rem' }}>
              <Link to="/feedback" style={{ textDecoration: 'underline', color: 'var(--color-primary)' }}>Share Feedback</Link>
            </div>
          </footer>

        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
