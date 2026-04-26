require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Item = require('./models/Item');
const Admin = require('./models/Admin');

const seedItems = [
  {
    title: 'Royal Sandalwood Gift Box',
    description: 'Exquisitely crafted sandalwood gift boxes with hand-painted motifs. Perfect return gifts that embody Indian tradition and elegance. Each box is individually crafted by artisans.',
    category: 'Gift',
    displayPrice: '₹499 onwards',
    actualPrice: 449,
    emoji: '🎁',
    tags: { featured: true, trending: true, newArrival: false },
    analytics: { views: 847, whatsappClicks: 123 },
    order: 1,
  },
  {
    title: 'Embossed Silk Gift Pouch Set',
    description: 'Set of 12 premium silk pouches with golden embroidery. Ideal for return gifts, holding dry fruits or jewelry. Available in 6 colors.',
    category: 'Gift',
    displayPrice: '₹299 onwards',
    actualPrice: 269,
    emoji: '🧧',
    tags: { featured: false, trending: false, newArrival: true },
    analytics: { views: 312, whatsappClicks: 44 },
    order: 2,
  },
  {
    title: 'Crystal Diya Collection',
    description: 'Handblown crystal diyas with silver accents. A timeless gift that illuminates homes and hearts alike. Each piece is unique.',
    category: 'Gift',
    displayPrice: '₹899 onwards',
    actualPrice: 799,
    emoji: '🪔',
    tags: { featured: true, trending: false, newArrival: false },
    analytics: { views: 621, whatsappClicks: 89 },
    order: 3,
  },
  {
    title: 'Meenakari Decorative Plate',
    description: 'Traditional meenakari work on brass plates with vibrant enamel colors. A piece of art for every home.',
    category: 'Gift',
    displayPrice: '₹649 onwards',
    actualPrice: 579,
    emoji: '🎊',
    tags: { featured: false, trending: true, newArrival: false },
    analytics: { views: 455, whatsappClicks: 67 },
    order: 4,
  },
  {
    title: 'Rajwada Invitation Suite',
    description: 'Regal wedding invitation suite inspired by Rajputana architecture. Includes main card, RSVP, and envelopes in handmade paper.',
    category: 'Card',
    displayPrice: '₹85 per card',
    actualPrice: 75,
    emoji: '💌',
    tags: { featured: true, trending: true, newArrival: false },
    analytics: { views: 1205, whatsappClicks: 234 },
    order: 1,
  },
  {
    title: 'Floral Watercolor Invite',
    description: 'Delicate watercolor florals on premium matte card stock. Modern and romantic — perfect for the contemporary couple.',
    category: 'Card',
    displayPrice: '₹55 per card',
    actualPrice: 48,
    emoji: '🌺',
    tags: { featured: true, trending: false, newArrival: true },
    analytics: { views: 789, whatsappClicks: 156 },
    order: 2,
  },
  {
    title: 'Digital E-Invite Package',
    description: 'Full digital invitation suite with animated cards, WhatsApp-ready formats, and RSVP management. Save trees, share elegantly.',
    category: 'Card',
    displayPrice: '₹2,999 complete',
    actualPrice: 2499,
    emoji: '📲',
    tags: { featured: false, trending: true, newArrival: true },
    analytics: { views: 934, whatsappClicks: 187 },
    order: 3,
  },
  {
    title: 'Grand Palace Banquet',
    description: 'A magnificent 5000 sq ft air-conditioned banquet hall with marble flooring, crystal chandeliers, and dedicated bridal suite. Capacity: 800 guests.',
    category: 'Hall',
    displayPrice: '₹2,50,000 per day',
    actualPrice: 225000,
    emoji: '🏛',
    tags: { featured: true, trending: false, newArrival: false },
    analytics: { views: 2341, whatsappClicks: 312 },
    order: 1,
  },
  {
    title: 'Garden Terrace Venue',
    description: 'Open-air terrace garden with city skyline views. Perfect for evening functions and poolside receptions. Capacity: 400 guests.',
    category: 'Hall',
    displayPrice: '₹1,50,000 per day',
    actualPrice: 135000,
    emoji: '🌿',
    tags: { featured: false, trending: true, newArrival: false },
    analytics: { views: 1876, whatsappClicks: 278 },
    order: 2,
  },
  {
    title: 'Heritage Haveli Venue',
    description: 'A restored 19th century haveli with original frescoes, courtyards, and jharokha windows. An unforgettable backdrop for royal weddings.',
    category: 'Hall',
    displayPrice: '₹3,50,000 per day',
    actualPrice: 315000,
    emoji: '🏰',
    tags: { featured: true, trending: false, newArrival: true },
    analytics: { views: 3102, whatsappClicks: 445 },
    order: 3,
  },
];

const seed = async () => {
  try {
    await connectDB();
    console.log('🌱 Starting seed...');

    // Clear existing
    await Item.deleteMany({});
    await Admin.deleteMany({});

    // Seed items
    await Item.insertMany(seedItems);
    console.log(`✅ ${seedItems.length} items seeded`);

    // Create admin
    await Admin.create({
      username: process.env.ADMIN_USERNAME || 'admin',
      password: process.env.ADMIN_PASSWORD || 'shagun@admin123',
      name: 'Shagun Admin',
    });
    console.log(`✅ Admin account created`);

    console.log('\n🌸 Seed complete!');
    console.log('Admin login:', process.env.ADMIN_USERNAME || 'admin');
    console.log('Password:', process.env.ADMIN_PASSWORD || 'shagun@admin123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seed();
