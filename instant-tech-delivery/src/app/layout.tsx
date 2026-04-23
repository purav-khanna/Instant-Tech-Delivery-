import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'Instant Tech Delivery',
  description: 'Premium tech delivery in under 20 minutes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <div style={{ minHeight: 'calc(100vh - 200px)' }}>
            {children}
          </div>
          <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '40px 24px', textAlign: 'center', marginTop: '60px', color: 'var(--text-muted)', fontSize: '14px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
              <div>&copy; {new Date().getFullYear()} Instant Tech Delivery. All rights reserved.</div>
              <div style={{ display: 'flex', gap: '24px' }}>
                <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
                <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Terms of Service</a>
                <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Contact Us</a>
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
