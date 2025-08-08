const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'electronics',
    stock: 50,
    rating: 4.5,
    numReviews: 120
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitor, GPS, and water resistance.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'electronics',
    stock: 30,
    rating: 4.3,
    numReviews: 85
  },
  {
    name: 'Premium Cotton T-Shirt',
    description: 'Comfortable 100% cotton t-shirt available in multiple colors and sizes.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    category: 'clothing',
    stock: 100,
    rating: 4.2,
    numReviews: 200
  },
  {
    name: 'Denim Jeans',
    description: 'Classic blue denim jeans with perfect fit and durability.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    category: 'clothing',
    stock: 75,
    rating: 4.4,
    numReviews: 150
  },
  {
    name: 'The Great Gatsby',
    description: 'F. Scott Fitzgerald\'s masterpiece about the Jazz Age and the American Dream.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
    category: 'books',
    stock: 200,
    rating: 4.7,
    numReviews: 300
  },
  {
    name: 'To Kill a Mockingbird',
    description: 'Harper Lee\'s classic novel about racial injustice in the American South.',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    category: 'books',
    stock: 150,
    rating: 4.6,
    numReviews: 250
  },
  {
    name: 'Modern Coffee Table',
    description: 'Elegant wooden coffee table perfect for any living room.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400&h=400&fit=crop',
    category: 'home',
    stock: 25,
    rating: 4.1,
    numReviews: 45
  },
  {
    name: 'Smart LED Light Bulb',
    description: 'WiFi-enabled smart bulb with 16 million colors and voice control.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    category: 'home',
    stock: 80,
    rating: 4.0,
    numReviews: 95
  },
  {
    name: 'Professional Basketball',
    description: 'Official size and weight basketball for indoor and outdoor use.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=400&fit=crop',
    category: 'sports',
    stock: 60,
    rating: 4.4,
    numReviews: 110
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap, perfect for home workouts.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
    category: 'sports',
    stock: 90,
    rating: 4.3,
    numReviews: 180
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof portable speaker with 20-hour battery life and deep bass.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    category: 'electronics',
    stock: 40,
    rating: 4.2,
    numReviews: 95
  },
  {
    name: 'Leather Wallet',
    description: 'Genuine leather wallet with multiple card slots and RFID protection.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
    category: 'other',
    stock: 70,
    rating: 4.1,
    numReviews: 65
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Created admin user:', adminUser.email);

    // Create regular user
    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'user123',
      role: 'user'
    });
    console.log('Created regular user:', regularUser.email);

    // Create products
    const createdProducts = await Product.create(products);
    console.log(`Created ${createdProducts.length} products`);

    console.log('Database seeded successfully!');
    console.log('\nLogin Credentials:');
    console.log('Admin - Email: admin@example.com, Password: admin123');
    console.log('User - Email: user@example.com, Password: user123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
