import { Link } from 'react-router-dom';
import { Heart, Gift } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{ 
      padding: '1.5rem 0', 
      background: 'rgba(255, 255, 255, 0.8)', 
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 100 
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', fontFamily: 'var(--font-heading)' }}>
          <Heart fill="var(--color-primary)" stroke="none" />
          SecretVal
        </Link>
        <Link to="/shop" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
          Send Gift <Gift size={16} style={{ marginLeft: '8px' }} />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
