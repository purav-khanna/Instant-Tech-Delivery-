const sqlite3 = require('sqlite3')
const { open } = require('sqlite')
const path = require('path')

async function setup() {
  const db = await open({
    filename: path.join(__dirname, '../database.sqlite'),
    driver: sqlite3.Database
  })

  await db.exec(`
    CREATE TABLE IF NOT EXISTS Products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      imageUrl TEXT NOT NULL,
      category TEXT NOT NULL,
      deliveryTime TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS Orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      totalAmount REAL NOT NULL,
      status TEXT NOT NULL,
      shippingAddress TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS OrderItems (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      priceAtTimeOfOrder REAL NOT NULL,
      FOREIGN KEY (orderId) REFERENCES Orders(id),
      FOREIGN KEY (productId) REFERENCES Products(id)
    );
  `);

  await db.exec('DELETE FROM Products');

  const products = [
    { name: "NVIDIA RTX 5090 Ti Founders Edition", description: "The ultimate 2026 GPU with 48GB GDDR7.", price: 2499.99, imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800", category: "Components", deliveryTime: "⚡ 20 min delivery" },
    { name: "Apple MacBook Pro 16 inch (M5 Max)", description: "Space Black, 64GB Unified Memory, 2TB SSD.", price: 3499.00, imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800", category: "Laptops", deliveryTime: "⚡ 15 min delivery" },
    { name: "Samsung Galaxy S26 Ultra", description: "Titanium chassis, 200MP Quad Camera, embedded AI processor.", price: 1299.99, imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800", category: "Phones", deliveryTime: "⚡ 12 min delivery" },
    { name: "Sony PlayStation 6 Pro", description: "Next-generation console with fully immersive haptics and 120fps 4K standard.", price: 699.99, imageUrl: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?auto=format&fit=crop&q=80&w=800", category: "Gaming", deliveryTime: "⚡ 25 min delivery" },
    { name: "Oculus Quest 4 Reality", description: "Standalone VR/AR headset with retina-resolution micro-OLED displays.", price: 499.00, imageUrl: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800", category: "Wearables", deliveryTime: "⚡ 18 min delivery" },
    { name: "Keychron Q1 Pro Wireless", description: "Custom mechanical keyboard. 75% layout, QMK/VIA support.", price: 199.00, imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800", category: "Accessories", deliveryTime: "⚡ 20 min delivery" },
    { name: "AMD Ryzen 9 9950X", description: "16-core, 32-thread unlocked desktop processor.", price: 799.00, imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", category: "Components", deliveryTime: "⚡ 15 min delivery" },
    { name: "Logitech MX Master 4S", description: "Advanced wireless mouse with hyper-fast scrolling and ergonomic design.", price: 109.99, imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800", category: "Accessories", deliveryTime: "⚡ 10 min delivery" },
    { name: "Sony WH-1000XM6", description: "Industry leading noise canceling wireless headphones.", price: 349.99, imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800", category: "Audio", deliveryTime: "⚡ 15 min delivery" },
    { name: "LG UltraGear 32 inch OLED", description: "4K 240Hz 0.03ms gaming monitor with extreme contrast.", price: 1199.99, imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800", category: "Monitors", deliveryTime: "⚡ 20 min delivery" },
    { name: "Apple iPad Pro 13 inch (M5)", description: "Ultra Retina XDR display, pro cameras and LiDAR scanner.", price: 1099.00, imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800", category: "Tablets", deliveryTime: "⚡ 18 min delivery" },
    { name: "Dyson Zone Wireless", description: "Air-purifying headphones with high-fidelity audio.", price: 699.00, imageUrl: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=800", category: "Audio", deliveryTime: "⚡ 20 min delivery" },
    { name: "Nintendo Switch 2", description: "Next-gen hybrid console with 4K output dock and magnetic joy-cons.", price: 399.99, imageUrl: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=800", category: "Gaming", deliveryTime: "⚡ 15 min delivery" },
    { name: "GoPro HERO 13 Black", description: "8K action camera with HyperSmooth 7.0 stabilization.", price: 499.00, imageUrl: "https://images.unsplash.com/photo-1502920514313-525810016024?auto=format&fit=crop&q=80&w=800", category: "Cameras", deliveryTime: "⚡ 12 min delivery" },
    { name: "Anker Prime 27,650mAh", description: "250W power bank capable of fast-charging two laptops simultaneously.", price: 179.99, imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800", category: "Accessories", deliveryTime: "⚡ 10 min delivery" }
  ];

  const stmt = await db.prepare('INSERT INTO Products (name, description, price, imageUrl, category, deliveryTime) VALUES (?, ?, ?, ?, ?, ?)');
  for (const p of products) {
    await stmt.run(p.name, p.description, p.price, p.imageUrl, p.category, p.deliveryTime);
  }
  await stmt.finalize();

  console.log("Database seeded successfully!");
}

setup().catch(console.error);
