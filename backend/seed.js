
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const importData = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();

    // Create admin only if it doesn't already exist
    const existingAdmin = await User.findOne({
      email: 'admin@shopnest.com'
    });

    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);

      await User.create({
        name: 'Admin User',
        email: 'admin@shopnest.com',
        password: hashedPassword,
        role: 'admin'
      });

      console.log('Admin account created!');
    } else {
      console.log('Admin already exists. Skipping.');
    }

    // Insert products only if collection is empty
    const productCount = await Product.countDocuments();

    if (productCount === 0) {
      const products = [
        {
          name: 'Wireless Noise-Cancelling Headphones',
          description: 'Immersive sound experience with advanced active noise cancellation.',
          price: 299.99,
          category: 'Electronics',
          stock: 15,
          imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
          ratings: 4.8,
          numReviews: 24
        },
        {
          name: 'Minimalist Modern Chair',
          description: 'A stylish and comfortable addition to any contemporary living room.',
          price: 150,
          category: 'Furniture',
          stock: 30,
          imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
          ratings: 4.2,
          numReviews: 12
        },
        {
          name: 'Professional DSLR Camera',
          description: 'Capture stunning moments with high-resolution clarity and speed.',
          price: 1199.99,
          category: 'Electronics',
          stock: 8,
          imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
          ratings: 4.9,
          numReviews: 50
        },
        {
          name: 'Classic White Sneakers',
          description: 'Versatile and comfortable, a staple for any casual outfit.',
          price: 85,
          category: 'Clothing',
          stock: 50,
          imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
          ratings: 4.5,
          numReviews: 89
        }
        
      ];

      await Product.insertMany(products);
      console.log('4 Products imported successfully!');
    } else {
      console.log(`Products already exist: ${productCount}. Skipping.`);
    }

    console.log('Seed process completed successfully!');
    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('Seed Error:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

importData();
