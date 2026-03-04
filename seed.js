const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const products = [
  // Electronics
  {
    name: 'Premium Wireless Noise-Cancelling Headphones',
    description:
      'Experience studio-quality sound with our flagship wireless headphones. Featuring advanced active noise cancellation, 40mm custom drivers, and up to 30 hours of battery life. Memory foam ear cushions provide all-day comfort, while Bluetooth 5.3 ensures seamless connectivity.',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600',
    ],
    category: 'Electronics',
    brand: 'SoundMax',
    stock: 45,
    rating: 4.7,
    numReviews: 234,
    featured: true,
    tags: ['wireless', 'noise-cancelling', 'bluetooth', 'premium'],
  },
  {
    name: 'Ultra-Slim 4K Smartwatch Pro',
    description:
      'Stay connected with this stunning 4K AMOLED smartwatch. Track your health with advanced sensors including ECG, SpO2, and continuous heart rate monitoring. Water-resistant to 50m with GPS and a 7-day battery life.',
    price: 449.99,
    originalPrice: 549.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
      'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600',
    ],
    category: 'Electronics',
    brand: 'TechVista',
    stock: 30,
    rating: 4.5,
    numReviews: 189,
    featured: true,
    tags: ['smartwatch', 'fitness', 'AMOLED', 'health'],
  },
  {
    name: 'Professional Camera Drone X1',
    description:
      'Capture breathtaking aerial footage with 8K resolution and 48MP photos. Features 3-axis gimbal stabilization, obstacle avoidance, intelligent flight modes, and a 45-minute flight time.',
    price: 1299.99,
    originalPrice: 1599.99,
    image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600',
    images: [
      'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600',
    ],
    category: 'Electronics',
    brand: 'SkyTech',
    stock: 15,
    rating: 4.8,
    numReviews: 92,
    featured: true,
    tags: ['drone', '8K', 'camera', 'professional'],
  },
  {
    name: 'Portable Bluetooth Speaker',
    description:
      'Rich 360-degree sound in a compact, waterproof design. With 24 hours of playtime, party mode for pairing multiple speakers, and a durable rubberized exterior perfect for outdoor adventures.',
    price: 79.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600',
    ],
    category: 'Electronics',
    brand: 'SoundMax',
    stock: 100,
    rating: 4.4,
    numReviews: 567,
    featured: false,
    tags: ['speaker', 'bluetooth', 'waterproof', 'portable'],
  },

  // Clothing
  {
    name: 'Premium Italian Leather Jacket',
    description:
      'Handcrafted from the finest Italian lambskin leather, this jacket features a classic biker silhouette with modern tailoring. Quilted shoulder panels, YKK zippers, and silk lining for ultimate luxury.',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
    ],
    category: 'Clothing',
    brand: 'Milano',
    stock: 20,
    rating: 4.9,
    numReviews: 78,
    featured: true,
    tags: ['leather', 'jacket', 'italian', 'luxury'],
  },
  {
    name: 'Classic Fit Cotton Oxford Shirt',
    description:
      'Timeless style meets everyday comfort. This Oxford shirt is crafted from premium long-staple cotton with a button-down collar. Perfect for both office and casual occasions. Machine washable.',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
    ],
    category: 'Clothing',
    brand: 'Heritage',
    stock: 75,
    rating: 4.3,
    numReviews: 321,
    featured: false,
    tags: ['shirt', 'cotton', 'oxford', 'classic'],
  },
  {
    name: 'Performance Running Sneakers',
    description:
      'Engineered for speed with responsive foam midsole, carbon-fiber plate, and breathable knit upper. Ultra-lightweight at just 198g with advanced traction outsole for all conditions.',
    price: 189.99,
    originalPrice: 229.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600',
    ],
    category: 'Clothing',
    brand: 'VeloRun',
    stock: 60,
    rating: 4.6,
    numReviews: 445,
    featured: true,
    tags: ['sneakers', 'running', 'performance', 'lightweight'],
  },

  // Home & Kitchen
  {
    name: 'Smart Espresso Machine Pro',
    description:
      'Barista-quality espresso at home. Features 19-bar Italian pump, built-in grinder with 15 settings, automatic milk frother, and app control. Make lattes, cappuccinos, and more at the touch of a button.',
    price: 699.99,
    originalPrice: 899.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600',
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600',
    ],
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    stock: 25,
    rating: 4.8,
    numReviews: 156,
    featured: true,
    tags: ['coffee', 'espresso', 'smart', 'kitchen'],
  },
  {
    name: 'Minimalist Ceramic Dinner Set (16-Piece)',
    description:
      'Elevate your dining with this handcrafted Japanese-inspired ceramic dinner set. Includes 4 dinner plates, 4 salad plates, 4 bowls, and 4 mugs. Microwave and dishwasher safe with a matte reactive glaze finish.',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600',
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600',
    ],
    category: 'Home & Kitchen',
    brand: 'ArtisanHome',
    stock: 35,
    rating: 4.6,
    numReviews: 98,
    featured: false,
    tags: ['ceramic', 'dinner-set', 'minimalist', 'kitchen'],
  },

  // Accessories
  {
    name: 'Titanium Aviator Sunglasses',
    description:
      'Ultra-lightweight titanium frames with polarized Carl Zeiss lenses. 100% UV protection with anti-reflective coating. Includes premium leather case and microfiber cloth. Perfect for driving and outdoor activities.',
    price: 249.99,
    originalPrice: 329.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600',
    ],
    category: 'Accessories',
    brand: 'OpticLux',
    stock: 50,
    rating: 4.7,
    numReviews: 201,
    featured: true,
    tags: ['sunglasses', 'titanium', 'polarized', 'aviator'],
  },
  {
    name: 'Handcrafted Leather Messenger Bag',
    description:
      'Full-grain vegetable-tanned leather messenger bag with brass hardware. Features padded laptop compartment (fits up to 15"), multiple organizer pockets, and adjustable canvas strap. Ages beautifully over time.',
    price: 199.99,
    originalPrice: 279.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600',
    ],
    category: 'Accessories',
    brand: 'CraftLeather',
    stock: 30,
    rating: 4.8,
    numReviews: 134,
    featured: false,
    tags: ['bag', 'leather', 'messenger', 'handcrafted'],
  },
  {
    name: 'Luxury Automatic Mechanical Watch',
    description:
      'Swiss-made automatic movement with 42-hour power reserve. Sapphire crystal glass, exhibition caseback, and 100m water resistance. Stainless steel case with genuine alligator leather strap.',
    price: 1499.99,
    originalPrice: 1999.99,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600',
    ],
    category: 'Accessories',
    brand: 'ChronoLux',
    stock: 10,
    rating: 4.9,
    numReviews: 67,
    featured: true,
    tags: ['watch', 'luxury', 'automatic', 'swiss'],
  },

  // Beauty
  {
    name: 'Anti-Aging Vitamin C Serum',
    description:
      'Clinical-strength 20% Vitamin C serum with Hyaluronic Acid and Vitamin E. Reduces fine lines, brightens skin tone, and protects against environmental damage. Dermatologist tested and cruelty-free.',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600',
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600',
    ],
    category: 'Beauty',
    brand: 'GlowScience',
    stock: 200,
    rating: 4.5,
    numReviews: 890,
    featured: false,
    tags: ['skincare', 'serum', 'vitamin-c', 'anti-aging'],
  },
  {
    name: 'Professional Hair Styling Set',
    description:
      'Complete styling toolkit with ceramic tourmaline flat iron, ionic blow dryer, and curling wand. Adjustable heat settings up to 450°F with auto shut-off safety feature. Includes heat-resistant travel pouch.',
    price: 129.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54571a150?w=600',
    images: [
      'https://images.unsplash.com/photo-1522338242992-e1a54571a150?w=600',
    ],
    category: 'Beauty',
    brand: 'StylePro',
    stock: 55,
    rating: 4.4,
    numReviews: 267,
    featured: false,
    tags: ['hair', 'styling', 'professional', 'tools'],
  },

  // Sports
  {
    name: 'Carbon Fiber Road Bike',
    description:
      'Race-ready carbon fiber frame with Shimano 105 groupset, hydraulic disc brakes, and aerodynamic deep-section wheels. Weighing just 7.8kg, this bike delivers pro-level performance at an incredible value.',
    price: 2499.99,
    originalPrice: 3199.99,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600',
    images: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600',
    ],
    category: 'Sports',
    brand: 'VeloForce',
    stock: 8,
    rating: 4.9,
    numReviews: 45,
    featured: true,
    tags: ['bike', 'carbon-fiber', 'road', 'cycling'],
  },
  {
    name: 'Smart Yoga Mat with AI Coach',
    description:
      'The future of yoga practice. This smart mat features pressure sensors that track your poses, balance, and alignment in real-time. Connects to the companion app for guided sessions and progress tracking. Non-slip, eco-friendly TPE material.',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600',
    ],
    category: 'Sports',
    brand: 'ZenFit',
    stock: 40,
    rating: 4.3,
    numReviews: 178,
    featured: false,
    tags: ['yoga', 'smart', 'fitness', 'mat'],
  },

  // Books
  {
    name: 'The Art of Modern JavaScript',
    description:
      'Master the latest JavaScript features and patterns with this comprehensive guide. Covers ES2024+, async programming, TypeScript integration, and building scalable applications. With real-world examples and exercises.',
    price: 49.99,
    originalPrice: 59.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
    ],
    category: 'Books',
    brand: 'TechPress',
    stock: 150,
    rating: 4.7,
    numReviews: 523,
    featured: false,
    tags: ['javascript', 'programming', 'book', 'tech'],
  },
  {
    name: 'Design Systems Handbook',
    description:
      'Learn how to create, maintain, and scale design systems that power great user experiences. Covers design tokens, component libraries, accessibility, and cross-team collaboration. Full-color with hundreds of examples.',
    price: 44.99,
    originalPrice: 54.99,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600',
    ],
    category: 'Books',
    brand: 'DesignPress',
    stock: 80,
    rating: 4.5,
    numReviews: 312,
    featured: false,
    tags: ['design', 'systems', 'UX', 'book'],
  },
];

const seedDB = async () => {
  try {
    await connectDB();
    console.log('Clearing existing products...');
    await Product.deleteMany({});
    console.log('Seeding products...');
    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully!`);
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
