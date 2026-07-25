const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

dotenv.config({ path: '../.env' });

const indianPropertiesDataset = [
  // HIGH RANGE PROPERTIES
  {
    title: '3 BHK Ultra-Luxury High-Rise Flat in Hiranandani Gardens',
    description: 'Ultra-luxurious 3 BHK apartment in Hiranandani Gardens, Powai, Mumbai. Features breathtaking Powai lake views, Italian marble flooring, VRV central AC, modular kitchen with Bosch appliances, double-glazed soundproof windows, and 24x7 multi-tier security in a premier gated township.',
    price: 95000,
    location: {
      city: 'Mumbai',
      address: 'Central Avenue, Powai, Mumbai'
    },
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    area: 1750,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Power Backup', 'Gas Pipeline', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '4 BHK Duplex Penthouse in DLF Golf Course Road',
    description: 'Opulent 4 BHK duplex penthouse overlooking DLF Golf Club, Gurgaon. Features private rooftop plunge pool, terrace garden, double-height ceiling living hall, smart home automation, 4 basement parking slots, and exclusive access to DLF Club 5.',
    price: 175000,
    location: {
      city: 'Delhi NCR',
      address: 'Golf Course Road, DLF Phase 5, Gurgaon'
    },
    propertyType: 'Apartment',
    bedrooms: 4,
    bathrooms: 5,
    area: 3600,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Air Conditioning', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '4 BHK Presidential Villa in Jubilee Hills',
    description: 'Palatial 4 BHK independent villa in Jubilee Hills, Hyderabad. Includes private landscaped gardens, heated outdoor swimming pool, home cinema lounge, 3-car garage, solar power backup, and servant quarters.',
    price: 220000,
    location: {
      city: 'Hyderabad',
      address: 'Road No. 36, Jubilee Hills, Hyderabad'
    },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 5,
    area: 4800,
    amenities: ['Private Garden', 'Swimming Pool', '24x7 Security', 'Garage', 'Pet Friendly', 'Power Backup', 'Air Conditioning', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Skyline Residence in UB City Towers',
    description: 'Iconic 3 BHK luxury apartment in Kingfisher Towers, UB City area, Bengaluru. Fully furnished with high-end imported furniture, private elevator access, panoramic city views, valet parking, and 24x7 concierge services.',
    price: 145000,
    location: {
      city: 'Bengaluru',
      address: 'Vittal Mallya Road, UB City, Bengaluru'
    },
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    area: 2400,
    amenities: ['24x7 Security', 'Clubhouse', 'Gym', 'Swimming Pool', 'Lift', 'Covered Parking', 'Balcony', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // MID RANGE PROPERTIES (FAMILY FLATS & GATED SOCIETIES)
  {
    title: '2 BHK Modern Flat in Prestige Shantiniketan, Whitefield',
    description: 'Spacious & sunlit 2 BHK flat near ITPL, Whitefield, Bengaluru. Equipped with modern interiors, geysers, wardrobes, high-speed fiber internet, piped gas, and reserved basement parking. 5 minutes from IT parks and metro station.',
    price: 38000,
    location: {
      city: 'Bengaluru',
      address: 'Whitefield Main Road, ITPL Back Gate, Bengaluru'
    },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1250,
    amenities: ['24x7 Security', 'Power Backup', 'Gym', 'Swimming Pool', 'Lift', 'Covered Parking', 'Clubhouse', 'Gas Pipeline'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Sunlit Flat in Godrej Woods, Sector 43, Noida',
    description: 'Well-appointed 2 BHK apartment in Godrej Woods township, Sector 43, Noida. Features forested green views, clubhouse, Olympic-size swimming pool, 24x7 security, and close proximity to Noida Expressway & Golf Course metro.',
    price: 32000,
    location: {
      city: 'Delhi NCR',
      address: 'Sector 43, Noida Expressway, Noida'
    },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1150,
    amenities: ['24x7 Security', 'Power Backup', 'Clubhouse', 'Gym', 'Covered Parking', 'Balcony', 'Gas Pipeline'],
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Gated Community Flat in Amanora Park Town',
    description: 'Family-friendly 2 BHK flat in Pune’s premier township Amanora Park Town, Hadapsar. Features integrated eco-city amenities, school, hospital, shopping mall, central park, and round-the-clock security.',
    price: 28000,
    location: {
      city: 'Pune',
      address: 'Amanora Park Town, Hadapsar, Pune'
    },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1080,
    amenities: ['24x7 Security', 'Power Backup', 'Gas Pipeline', 'Balcony', 'Covered Parking', 'Clubhouse'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Family Apartment in Lodha Palava City',
    description: 'Comfortable 3 BHK family apartment in Lodha Palava Lakeshore Greens, Dombivli, Mumbai. Township includes Olympic sports complex, ICSE school, grand clubhouse, lakefront promenade, and shuttle buses to Nilje station.',
    price: 30000,
    location: {
      city: 'Mumbai',
      address: 'Kalyan-Shil Road, Palava City, Dombivli East, Mumbai'
    },
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 2,
    area: 1350,
    amenities: ['24x7 Security', 'Clubhouse', 'Gym', 'Swimming Pool', 'Power Backup', 'Covered Parking', 'Balcony'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Sea View Flat in House of Hiranandani, OMR',
    description: 'Charming 2 BHK apartment in House of Hiranandani, Egattur, OMR, Chennai. Features Bay of Bengal sea views, squash court, swimming pool, manicured gardens, piped gas, and 24x7 security.',
    price: 26000,
    location: {
      city: 'Chennai',
      address: 'Navalur, OMR IT Expressway, Chennai'
    },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    amenities: ['24x7 Security', 'Power Backup', 'Lift', 'Gym', 'Covered Parking', 'Balcony'],
    images: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '1 BHK Executive Studio Flat in Madhapur IT Corridor',
    description: 'Fully furnished 1 BHK executive studio flat in Madhapur near Cyber Towers, Hyderabad. Ideal for software professionals. Includes AC, smart TV, sofa, double bed, kitchen setup, power backup, and elevator.',
    price: 22000,
    location: {
      city: 'Hyderabad',
      address: 'Near Cyber Towers, Madhapur, Hyderabad'
    },
    propertyType: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    area: 650,
    amenities: ['24x7 Security', 'Air Conditioning', 'Power Backup', 'Lift', 'Furnished', 'Covered Parking'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Spacious Flat in Salt Lake Sector 2',
    description: 'Bright and airy 3 BHK flat in Salt Lake Sector 2, Kolkata. Walking distance from Karunamoyee metro station. Features wide balconies, 24-hour water supply, power backup, and reserved open parking.',
    price: 34000,
    location: {
      city: 'Kolkata',
      address: 'Block CL, Salt Lake Sector 2, Kolkata'
    },
    propertyType: 'House',
    bedrooms: 3,
    bathrooms: 2,
    area: 1550,
    amenities: ['Power Backup', 'Balcony', 'Pet Friendly', 'Covered Parking'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Smart Gated Flat in Prahlad Nagar',
    description: 'Modern 2 BHK gated society flat near Corporate Road, Prahlad Nagar, Ahmedabad. Includes solar water heating, club house, landscaped gardens, 24x7 security, and piped gas connection.',
    price: 24000,
    location: {
      city: 'Ahmedabad',
      address: 'Corporate Road, Prahlad Nagar, Ahmedabad'
    },
    propertyType: 'Condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    amenities: ['24x7 Security', 'Clubhouse', 'Gym', 'Power Backup', 'Gas Pipeline', 'Covered Parking'],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  }
];

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/househunt';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for Indian Metro Housing seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Property.deleteMany({});
    await Booking.deleteMany({});

    // 1. Create Default Admin User
    const admin = await User.create({
      name: 'Rajesh Kumar (Super Admin)',
      email: 'admin@househunt.com',
      password: 'adminpassword123',
      role: 'admin',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    });

    // 2. Create Sample Property Owners
    const owner1 = await User.create({
      name: 'Priya Sharma',
      email: 'owner@househunt.com',
      password: 'ownerpassword123',
      role: 'owner',
      phone: '+91 98112 34567',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    });

    const owner2 = await User.create({
      name: 'Vikramaditya Verma',
      email: 'vikram@househunt.com',
      password: 'ownerpassword123',
      role: 'owner',
      phone: '+91 99887 65432',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
    });

    const owner3 = await User.create({
      name: 'Ananya Iyer',
      email: 'ananya@househunt.com',
      password: 'ownerpassword123',
      role: 'owner',
      phone: '+91 97123 45678',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    });

    // 3. Create Sample Renter User
    const renter = await User.create({
      name: 'Rohan Mehta',
      email: 'user@househunt.com',
      password: 'userpassword123',
      role: 'user',
      phone: '+91 91234 56789',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80'
    });

    // Assign owner references round-robin to properties
    const ownersList = [owner1._id, owner2._id, owner3._id];
    const propertiesToInsert = indianPropertiesDataset.map((item, idx) => ({
      ...item,
      owner: ownersList[idx % ownersList.length]
    }));

    const insertedProperties = await Property.insertMany(propertiesToInsert);
    console.log(`Successfully seeded ${insertedProperties.length} realistic Indian Metropolitan properties.`);

    // 4. Create Sample Reservation
    const sampleProperty = insertedProperties[0];
    const today = new Date();
    const nextMonthStart = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const nextMonthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 15);

    await Booking.create({
      property: sampleProperty._id,
      user: renter._id,
      owner: sampleProperty.owner,
      startDate: nextMonthStart,
      endDate: nextMonthEnd,
      totalPrice: Math.round((14 * sampleProperty.price) / 30),
      status: 'confirmed',
      notes: 'Looking forward to moving in!'
    });
    console.log('Created sample reservation in INR.');

    console.log('\n--- SEEDING COMPLETED SUCCESSFULLY ---');
    if (require.main === module) {
      process.exit(0);
    }
  } catch (error) {
    console.error('Seeding Error:', error);
    if (require.main === module) {
      process.exit(1);
    }
  }
};

module.exports = { seedData, indianPropertiesDataset };

if (require.main === module) {
  seedData();
}
