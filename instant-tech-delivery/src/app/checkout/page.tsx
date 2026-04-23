'use client';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function Checkout() {
  const { cart, totalAmount, clearCart } = useCart();
  const router = useRouter();
  
  const [step, setStep] = useState(1);

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="page-container" style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Your cart is empty</h2>
        <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => router.push('/')}>Go Back Home</button>
      </div>
    );
  }

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          totalAmount,
          shippingAddress: `${address}, ${landmark}, ${pincode} (Phone: ${phone})`,
          paymentMethod
        })
      });

      const data = await res.json();
      if (data.success) {
        clearCart();
        router.push(`/success?orderId=${data.orderId}`);
      } else {
        alert('Failed to place order.');
      }
    } catch (err) {
      console.error(err);
      alert('Error placing order.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '600px' }}>
      <div className="glass-panel" style={{ padding: '40px' }}>
        <h1 style={{ marginBottom: '8px', fontSize: '28px' }}>Checkout</h1>
        
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
          <div style={{ flex: 1, height: '4px', background: 'var(--primary)', borderRadius: '2px' }} />
          <div style={{ flex: 1, height: '4px', background: step === 2 ? 'var(--primary)' : 'rgba(255,255,255,0.1)', borderRadius: '2px', transition: 'background 0.3s' }} />
        </div>

        {step === 1 ? (
          <form onSubmit={handleNextStep}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '18px', fontWeight: 'bold' }}>Step 1: Shipping Details</p>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Delivery Address</label>
              <input type="text" required className="input-field" placeholder="e.g. 123 Tech Avenue, Apt 4" value={address} onChange={e => setAddress(e.target.value)} />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Phone Number</label>
              <input type="tel" required className="input-field" placeholder="e.g. +1 234 567 8900" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Pincode / Zip</label>
                <input type="text" required className="input-field" placeholder="e.g. 10001" value={pincode} onChange={e => setPincode(e.target.value)} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Nearby Landmark</label>
                <input type="text" required className="input-field" placeholder="e.g. Near Central Park" value={landmark} onChange={e => setLandmark(e.target.value)} />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '16px', fontSize: '18px' }}>
              Continue to Payment
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '18px', fontWeight: 'bold' }}>Step 2: Payment Method</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              {['Credit Card', 'UPI', 'Cash on Delivery'].map((method) => (
                <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', border: paymentMethod === method ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)', background: paymentMethod === method ? 'rgba(59, 130, 246, 0.1)' : 'rgba(0,0,0,0.2)', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}>
                  <input type="radio" name="payment" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} style={{ cursor: 'pointer', width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                  <span style={{ fontSize: '16px', fontWeight: paymentMethod === method ? 'bold' : 'normal' }}>{method}</span>
                </label>
              ))}
            </div>

            <div style={{ marginBottom: '32px', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
                <span>Total to Pay</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <button type="button" className="btn-secondary" style={{ flex: 1, padding: '16px', fontSize: '16px' }} onClick={() => setStep(1)}>
                Back
              </button>
              <button type="submit" className="btn-primary" style={{ flex: 2, padding: '16px', fontSize: '18px' }} disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Confirm Order'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
