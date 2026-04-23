'use client';
import { useEffect, useState } from 'react';
import { Product, useCart } from '@/context/CartContext';
import ProductModal from '@/components/ProductModal';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <main>
      <section style={{ padding: '80px 24px', textAlign: 'center', background: 'linear-gradient(180deg, rgba(59, 130, 246, 0.1) 0%, rgba(11, 15, 26, 0) 100%)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <h1 style={{ fontSize: '64px', fontWeight: 'bold', marginBottom: '16px', letterSpacing: '-0.02em' }}>Tech Delivered in Minutes</h1>
        <p style={{ fontSize: '20px', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 40px' }}>
          Get high-performance electronics delivered in under 20 minutes. Experience the kinetic ether.
        </p>
        <div style={{ maxWidth: '500px', margin: '0 auto', position: 'relative' }}>
          <input type="text" placeholder="Search for GPUs, Laptops, Phones..." className="input-field" style={{ padding: '16px 24px', borderRadius: '32px', fontSize: '16px' }} />
        </div>
      </section>

      <section className="page-container">
        <h2 style={{ marginBottom: '32px', fontSize: '24px' }}>Trending Tech</h2>
        <div className="grid-container" style={{ padding: 0 }}>
          {products.map(product => (
            <div 
              key={product.id} 
              className="glass-panel" 
              style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'transform 0.2s', overflow: 'hidden' }}
              onClick={() => setSelectedProduct(product)}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 'bold', marginBottom: '8px' }}>{product.deliveryTime}</div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px', flex: 1 }}>{product.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                  <span style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary)' }}>${product.price.toFixed(2)}</span>
                  <button 
                    className="btn-primary" 
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    style={{ padding: '8px 16px', fontSize: '14px' }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  );
}
