'use client';
import { Product } from '@/context/CartContext';
import { useCart } from '@/context/CartContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} onClick={onClose} />
      <div className="glass-panel" style={{ position: 'relative', width: '90%', maxWidth: '900px', display: 'flex', overflow: 'hidden', maxHeight: '90vh' }}>
        
        <div style={{ flex: '1', background: 'rgba(0,0,0,0.3)' }}>
          <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div style={{ flex: '1', padding: '40px', display: 'flex', flexDirection: 'column' }}>
          <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer' }}>✕</button>
          
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 'bold', alignSelf: 'flex-start', marginBottom: '16px' }}>
            {product.deliveryTime}
          </div>
          
          <h2 style={{ fontSize: '32px', marginBottom: '8px' }}>{product.name}</h2>
          <div style={{ fontSize: '24px', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '24px' }}>${product.price.toFixed(2)}</div>
          
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '32px', flex: 1 }}>
            {product.description}
          </p>
          
          <button 
            className="btn-primary" 
            style={{ width: '100%', padding: '16px', fontSize: '18px' }}
            onClick={() => {
              addToCart(product);
              onClose();
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
