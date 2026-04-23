'use client';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, updateQuantity, removeFromCart, totalAmount } = useCart();
  const router = useRouter();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999 }}
        onClick={() => setCartOpen(false)}
      />
      <div className="glass-panel" style={{ position: 'fixed', right: 0, top: 0, bottom: 0, width: '400px', zIndex: 1000, padding: '24px', display: 'flex', flexDirection: 'column', borderTopRightRadius: 0, borderBottomRightRadius: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2>Your Cart</h2>
          <button onClick={() => setCartOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '20px', cursor: 'pointer' }}>✕</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {cart.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '16px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <img src={item.imageUrl} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '4px' }}>{item.name}</h4>
                  <div style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '8px' }}>${item.price.toFixed(2)}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="btn-secondary" style={{ padding: '4px 8px' }}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="btn-secondary" style={{ padding: '4px 8px' }}>+</button>
                    <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 'auto', background: 'transparent', color: '#EF4444', border: 'none', cursor: 'pointer' }}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '18px', fontWeight: 'bold' }}>
            <span>Total</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
          <button 
            className="btn-primary" 
            style={{ width: '100%' }}
            disabled={cart.length === 0}
            onClick={() => {
              setCartOpen(false);
              router.push('/checkout');
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
