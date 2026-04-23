import { NextResponse } from 'next/server';
import { openDb } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const db = await openDb();
    const body = await request.json();
    const { items, totalAmount, shippingAddress } = body;

    if (!items || !items.length || !shippingAddress) {
      return NextResponse.json({ error: 'Invalid order data' }, { status: 400 });
    }

    const result = await db.run(
      'INSERT INTO Orders (totalAmount, status, shippingAddress) VALUES (?, ?, ?)',
      [totalAmount, 'Pending', shippingAddress]
    );
    
    const orderId = result.lastID;

    const stmt = await db.prepare('INSERT INTO OrderItems (orderId, productId, quantity, priceAtTimeOfOrder) VALUES (?, ?, ?, ?)');
    for (const item of items) {
      await stmt.run(orderId, item.id, item.quantity, item.price);
    }
    await stmt.finalize();

    return NextResponse.json({ success: true, orderId });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
