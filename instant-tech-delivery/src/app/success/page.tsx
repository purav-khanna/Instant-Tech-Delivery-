'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

const TRACKING_STAGES = [
  { id: 1, label: 'Order Placed', description: 'We have received your order.' },
  { id: 2, label: 'Packing', description: 'Your items are being securely packed.' },
  { id: 3, label: 'Out for Delivery', description: 'Driver is on the way. ETA: < 20 mins.' },
  { id: 4, label: 'Delivered', description: 'Enjoy your new tech!' }
];

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const router = useRouter();
  
  const [currentStage, setCurrentStage] = useState(1);

  useEffect(() => {
    if (currentStage >= 4) return;
    
    const timer = setTimeout(() => {
      setCurrentStage(prev => prev + 1);
    }, 4000);

    return () => clearTimeout(timer);
  }, [currentStage]);

  return (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap', justifyContent: 'center' }}>
      
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', width: '100%', maxWidth: '400px' }}>
        <div style={{ 
          width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', 
          color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontSize: '40px', margin: '0 auto 24px', boxShadow: '0 0 30px rgba(16, 185, 129, 0.3)',
          transition: 'transform 0.3s'
        }}>
          ✓
        </div>
        
        <h1 style={{ fontSize: '28px', marginBottom: '16px' }}>Order Confirmed!</h1>
        <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Your order is arriving in under 20 minutes.
        </p>
        {orderId && (
          <p style={{ fontSize: '14px', color: 'var(--primary)', marginBottom: '32px' }}>
            Order ID: #{orderId.padStart(6, '0')}
          </p>
        )}
        
        <button className="btn-secondary" style={{ width: '100%' }} onClick={() => router.push('/')}>Back to Home</button>
      </div>

      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '500px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', background: currentStage === 4 ? 'var(--success)' : 'var(--primary)', borderRadius: '50%', boxShadow: `0 0 10px ${currentStage === 4 ? 'var(--success)' : 'var(--primary)'}`, animation: currentStage < 4 ? 'pulse 1.5s infinite' : 'none' }}></span>
          Live Tracker
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Track your delivery in real-time.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '15px', top: '20px', bottom: '40px', width: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }}></div>

          {TRACKING_STAGES.map((stage) => {
            const isCompleted = currentStage >= stage.id;
            const isCurrent = currentStage === stage.id;
            
            return (
              <div key={stage.id} style={{ display: 'flex', gap: '24px', position: 'relative', zIndex: 1, opacity: isCompleted ? 1 : 0.4, transition: 'opacity 0.5s' }}>
                <div style={{ 
                  width: '32px', height: '32px', borderRadius: '50%', 
                  background: isCompleted ? 'var(--primary)' : 'var(--bg-surface-light)',
                  border: isCurrent ? '4px solid rgba(59, 130, 246, 0.3)' : '4px solid var(--bg-dark)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '14px', fontWeight: 'bold', flexShrink: 0,
                  transition: 'all 0.3s',
                  boxShadow: isCurrent ? '0 0 15px var(--primary)' : 'none'
                }}>
                  {isCompleted ? '✓' : stage.id}
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', marginBottom: '4px', color: isCurrent ? 'var(--primary)' : 'white', transition: 'color 0.3s' }}>{stage.label}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{stage.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <style>{`
          @keyframes pulse {
            0% { transform: scale(0.95); opacity: 0.5; }
            50% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(0.95); opacity: 0.5; }
          }
        `}</style>
      </div>

    </div>
  );
}

export default function Success() {
  return (
    <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <Suspense fallback={<div style={{ textAlign: 'center' }}>Loading Tracker...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
