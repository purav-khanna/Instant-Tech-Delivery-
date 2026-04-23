'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { cart, setCartOpen } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(11, 15, 26, 0.8)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        <Link href="/" style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', textDecoration: 'none' }}>
          ⚡ ITD
        </Link>
        
        <div style={{ display: 'flex', gap: '24px', fontSize: '14px', fontWeight: 500 }}>
          <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Categories</Link>
          <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Deals</Link>
          <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Orders</Link>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link href="/login" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Sign In</Link>
        <button onClick={() => setCartOpen(true)} className="btn-secondary" style={{ position: 'relative' }}>
          Cart
          {itemCount > 0 && (
            <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--primary)', color: 'white', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
