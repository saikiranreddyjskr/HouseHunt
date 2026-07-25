const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

dotenv.config({ path: '../.env' });

const indianPropertiesDataset = [
  // 1. MUMBAI
  {
    title: '3 BHK Ultra-Luxury High-Rise Flat in Hiranandani Gardens',
    description: 'Ultra-luxurious 3 BHK apartment in Hiranandani Gardens, Powai, Mumbai. Features breathtaking Powai lake views, Italian marble flooring, VRV central AC, modular kitchen with Bosch appliances, double-glazed soundproof windows, and 24x7 multi-tier security in a premier gated township.',
    price: 95000,
    location: { city: 'Mumbai', address: 'Central Avenue, Powai, Mumbai' },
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
    title: '1 BHK Executive Sea View Studio Flat in Bandra West',
    description: 'Ultra-chique 1 BHK Studio Flat located on Carter Road, Bandra West. Panoramic Arabian Sea views, designer interiors, fully air-conditioned, high-speed fiber Wi-Fi, modern kitchenette, and secure access.',
    price: 48000,
    location: { city: 'Mumbai', address: 'Carter Road, Bandra West, Mumbai' },
    propertyType: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    area: 550,
    amenities: ['24x7 Security', 'Lift', 'Balcony', 'Furnished', 'Air Conditioning', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Smart Condo in Lodha Park, Lower Parel',
    description: 'State-of-the-art 2 BHK Smart Condo with home automation, app-controlled lighting, keyless lock, private balcony overlooking 7-acre park, infinity swimming pool, and sky lounge.',
    price: 72000,
    location: { city: 'Mumbai', address: 'Senapati Bapat Marg, Lower Parel, Mumbai' },
    propertyType: 'Condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup', 'Gas Pipeline'],
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '4 BHK Independent Beachside Villa in Juhu Scheme',
    description: 'Palatial 4 BHK independent villa in Juhu Scheme. Private landscaped lawns, private pool, servant room, 3 covered parking slots, fully furnished with imported mahogany furniture.',
    price: 250000,
    location: { city: 'Mumbai', address: 'Juhu Tara Road, Juhu, Mumbai' },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 5,
    area: 4200,
    amenities: ['24x7 Security', 'Swimming Pool', 'Covered Parking', 'Balcony', 'Furnished', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 2. BENGALURU
  {
    title: '2 BHK Modern Flat in Prestige Shantiniketan, Whitefield',
    description: 'Spacious & sunlit 2 BHK flat near ITPL, Whitefield, Bengaluru. Equipped with modern interiors, geysers, wardrobes, high-speed fiber internet, piped gas, and reserved basement parking.',
    price: 38000,
    location: { city: 'Bengaluru', address: 'Whitefield Main Road, ITPL Back Gate, Bengaluru' },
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
    title: '4 BHK Luxury Independent Villa in Sadashivanagar',
    description: 'Exclusive 4 BHK villa with lush private garden, teakwood woodwork, Italian bath fittings, solar hot water system, and round-the-clock security in Bengaluru’s premier green neighborhood.',
    price: 180000,
    location: { city: 'Bengaluru', address: 'Armane Nagar, Sadashivanagar, Bengaluru' },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    area: 3800,
    amenities: ['24x7 Security', 'Covered Parking', 'Balcony', 'Furnished', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '1 BHK Designer Studio Flat in Indiranagar 100ft Road',
    description: 'Trendy 1 BHK Studio Flat located right off 100ft Road, Indiranagar. Fully furnished with workspace, high-speed Wi-Fi, microwave, Smart TV, and rooftop garden access.',
    price: 32000,
    location: { city: 'Bengaluru', address: '100 Feet Road, Indiranagar, Bengaluru' },
    propertyType: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    amenities: ['24x7 Security', 'Furnished', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Smart Condo in Embassy GolfLinks',
    description: 'High-tech 3 BHK Smart Condo facing the KGA Golf Course. Features voice-controlled curtains, biometric doors, clubhouse access, temperature-controlled pool, and tennis court.',
    price: 90000,
    location: { city: 'Bengaluru', address: 'Off Intermediate Ring Road, Domlur, Bengaluru' },
    propertyType: 'Condo',
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 3. DELHI NCR
  {
    title: '4 BHK Duplex Penthouse in DLF Golf Course Road',
    description: 'Opulent 4 BHK duplex penthouse overlooking DLF Golf Club, Gurgaon. Private rooftop plunge pool, terrace garden, double-height ceiling living hall, smart automation, and Club 5 access.',
    price: 175000,
    location: { city: 'Delhi NCR', address: 'Golf Course Road, DLF Phase 5, Gurgaon' },
    propertyType: 'Apartment',
    bedrooms: 4,
    bathrooms: 5,
    area: 3600,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Residential House in Vasant Vihar',
    description: 'Spacious 3 BHK independent residential house with private driveway, front lawn, servant quarters, marble flooring, and 24-hour municipal water connection.',
    price: 110000,
    location: { city: 'Delhi NCR', address: 'Block C, Vasant Vihar, New Delhi' },
    propertyType: 'House',
    bedrooms: 3,
    bathrooms: 3,
    area: 2800,
    amenities: ['24x7 Security', 'Covered Parking', 'Balcony', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Sunlit Flat in Godrej Woods, Sector 43, Noida',
    description: 'Well-appointed 2 BHK apartment in Godrej Woods township, Sector 43, Noida. Forested green views, clubhouse, Olympic-size swimming pool, 24x7 security, and close proximity to Noida Expressway.',
    price: 32000,
    location: { city: 'Delhi NCR', address: 'Sector 43, Noida Expressway, Noida' },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1150,
    amenities: ['24x7 Security', 'Power Backup', 'Clubhouse', 'Gym', 'Covered Parking', 'Balcony', 'Gas Pipeline'],
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 4. HYDERABAD
  {
    title: '4 BHK Presidential Villa in Jubilee Hills',
    description: 'Palatial 4 BHK independent villa in Jubilee Hills, Hyderabad. Includes private landscaped gardens, heated outdoor swimming pool, home cinema lounge, 3-car garage, and solar power backup.',
    price: 220000,
    location: { city: 'Hyderabad', address: 'Road No. 36, Jubilee Hills, Hyderabad' },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 5,
    area: 4800,
    amenities: ['24x7 Security', 'Swimming Pool', 'Covered Parking', 'Balcony', 'Pet Friendly', 'Power Backup', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '1 BHK Executive Studio Flat in Madhapur IT Corridor',
    description: 'Fully furnished 1 BHK executive studio flat near Cyber Towers, Madhapur. Ideal for software professionals. Includes AC, Smart TV, sofa, double bed, kitchen setup, power backup, and elevator.',
    price: 22000,
    location: { city: 'Hyderabad', address: 'Near Cyber Towers, Madhapur, Hyderabad' },
    propertyType: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    area: 650,
    amenities: ['24x7 Security', 'Power Backup', 'Lift', 'Furnished', 'Covered Parking'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Sky Condo in My Home Bhooja, HITEC City',
    description: 'Ultra-luxurious 3 BHK Smart Condo in My Home Bhooja. Smart home touch panels, panoramic balcony, indoor badminton court, gym, and infinity pool.',
    price: 85000,
    location: { city: 'Hyderabad', address: 'HITEC City Main Road, Gachibowli, Hyderabad' },
    propertyType: 'Condo',
    bedrooms: 3,
    bathrooms: 3,
    area: 2500,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup', 'Gas Pipeline'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 5. PUNE
  {
    title: '2 BHK Gated Community Flat in Amanora Park Town',
    description: 'Family-friendly 2 BHK flat in Pune’s premier township Amanora Park Town, Hadapsar. Features integrated eco-city amenities, school, hospital, shopping mall, central park, and round-the-clock security.',
    price: 28000,
    location: { city: 'Pune', address: 'Amanora Park Town, Hadapsar, Pune' },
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
    title: '3 BHK Smart Condo in Trump Towers, Kalyani Nagar',
    description: 'Exquisite 3 BHK Smart Condo featuring private elevator landing, valet service, concierges, spa, temperature controlled outdoor pool, and private wine cellar.',
    price: 105000,
    location: { city: 'Pune', address: 'Kalyani Nagar Main Road, Pune' },
    propertyType: 'Condo',
    bedrooms: 3,
    bathrooms: 4,
    area: 2600,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '4 BHK Residential House in Koregaon Park Lane 7',
    description: 'Charming 4 BHK independent house surrounded by lush greenery in Koregaon Park. High ceilings, private courtyard, solar panels, and 2-car covered garage.',
    price: 115000,
    location: { city: 'Pune', address: 'Lane 7, Koregaon Park, Pune' },
    propertyType: 'House',
    bedrooms: 4,
    bathrooms: 4,
    area: 3200,
    amenities: ['24x7 Security', 'Covered Parking', 'Balcony', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 6. CHENNAI
  {
    title: '2 BHK Sea View Flat in House of Hiranandani, OMR',
    description: 'Charming 2 BHK apartment in House of Hiranandani, Egattur, OMR, Chennai. Bay of Bengal sea views, squash court, swimming pool, manicured gardens, piped gas, and 24x7 security.',
    price: 26000,
    location: { city: 'Chennai', address: 'Navalur, OMR IT Expressway, Chennai' },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    amenities: ['24x7 Security', 'Power Backup', 'Lift', 'Gym', 'Covered Parking', 'Balcony'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Beachfront Villa in East Coast Road (ECR)',
    description: 'Serene 3 BHK beachfront villa along ECR, Chennai. Direct beach entrance, wooden gazebo, private swimming pool, coconut grove garden, and full security power backup.',
    price: 130000,
    location: { city: 'Chennai', address: 'East Coast Road, ECR, Injambakkam, Chennai' },
    propertyType: 'Villa',
    bedrooms: 3,
    bathrooms: 3,
    area: 2900,
    amenities: ['24x7 Security', 'Swimming Pool', 'Covered Parking', 'Balcony', 'Pet Friendly', 'Power Backup', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '1 BHK Compact Studio Flat in T. Nagar',
    description: 'Centrally located 1 BHK Studio Flat in T. Nagar shopping hub. AC, double bed, kitchen amenities, lifts, and immediate access to metro station.',
    price: 18000,
    location: { city: 'Chennai', address: 'Usman Road, T. Nagar, Chennai' },
    propertyType: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    area: 500,
    amenities: ['24x7 Security', 'Lift', 'Power Backup', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 7. KOLKATA
  {
    title: '3 BHK Spacious Flat in Salt Lake Sector 2',
    description: 'Bright and airy 3 BHK flat in Salt Lake Sector 2, Kolkata. Walking distance from Karunamoyee metro station. Wide balconies, 24-hour water supply, power backup, and reserved open parking.',
    price: 34000,
    location: { city: 'Kolkata', address: 'Block CL, Salt Lake Sector 2, Kolkata' },
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 2,
    area: 1550,
    amenities: ['Power Backup', 'Balcony', 'Pet Friendly', 'Covered Parking', '24x7 Security'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '4 BHK Colonial Style Residential House in Ballygunge',
    description: 'Grand 4 BHK independent heritage house in Ballygunge Park. Teak woodwork, spacious verandah, private garden, servant quarter, and 2-car parking.',
    price: 85000,
    location: { city: 'Kolkata', address: 'Ballygunge Circular Road, Kolkata' },
    propertyType: 'House',
    bedrooms: 4,
    bathrooms: 3,
    area: 3100,
    amenities: ['Power Backup', 'Balcony', 'Pet Friendly', 'Covered Parking'],
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK High-Rise Smart Condo in Urbana Towers',
    description: 'Luxury 2 BHK Smart Condo in Urbana, Anandapur. 45th-floor city skyline views, central AC, Olympic pool, indoor squash court, and high-speed lifts.',
    price: 45000,
    location: { city: 'Kolkata', address: '78 Urban Deshapriya Park Rd, Anandapur, Kolkata' },
    propertyType: 'Condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1300,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 8. AHMEDABAD
  {
    title: '2 BHK Smart Gated Flat in Prahlad Nagar',
    description: 'Modern 2 BHK gated society flat near Corporate Road, Prahlad Nagar, Ahmedabad. Includes solar water heating, club house, landscaped gardens, 24x7 security, and piped gas connection.',
    price: 24000,
    location: { city: 'Ahmedabad', address: 'Corporate Road, Prahlad Nagar, Ahmedabad' },
    propertyType: 'Condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    amenities: ['24x7 Security', 'Clubhouse', 'Gym', 'Power Backup', 'Gas Pipeline', 'Covered Parking'],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '4 BHK Royal Villa in Satellite Green Acres',
    description: 'Magnificent 4 BHK Villa with private plunge pool, gazebos, marble floors, modern kitchen, 3 basement parking slots, and gated township security.',
    price: 95000,
    location: { city: 'Ahmedabad', address: 'Satellite Road, Bodakdev, Ahmedabad' },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    area: 3600,
    amenities: ['24x7 Security', 'Swimming Pool', 'Covered Parking', 'Balcony', 'Power Backup', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Residential House in Thaltej',
    description: 'Comfortable 3 BHK independent house in Thaltej. Covered parking, garden space, modular kitchen, solar water heating, and nearby international schools.',
    price: 40000,
    location: { city: 'Ahmedabad', address: 'Thaltej Main Road, Ahmedabad' },
    propertyType: 'House',
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    amenities: ['Covered Parking', 'Balcony', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 9. JAIPUR
  {
    title: '4 BHK Heritage Royal Villa in Vaishali Nagar',
    description: 'Regal 4 BHK Royal Villa in Vaishali Nagar, Jaipur. Rajasthan arch design, private court, garden, Italian marble, and servant quarters.',
    price: 65000,
    location: { city: 'Jaipur', address: 'Queens Road, Vaishali Nagar, Jaipur' },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    area: 3400,
    amenities: ['24x7 Security', 'Covered Parking', 'Balcony', 'Furnished', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Independent Residential House in C-Scheme',
    description: 'Elegant 3 BHK independent house in C-Scheme heart of Jaipur. Wide balconies, private garage, quiet residential lane, and modern bathrooms.',
    price: 45000,
    location: { city: 'Jaipur', address: 'Bhagwan Das Road, C-Scheme, Jaipur' },
    propertyType: 'House',
    bedrooms: 3,
    bathrooms: 3,
    area: 2200,
    amenities: ['Covered Parking', 'Balcony', 'Power Backup', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Smart Condo in Jewel of India, JLN Marg',
    description: 'High-end 2 BHK Smart Condo on JLN Marg. Temperature-controlled pool, gym, club house, sky walk, and security automation.',
    price: 38000,
    location: { city: 'Jaipur', address: 'JLN Marg, Malviya Nagar, Jaipur' },
    propertyType: 'Condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1350,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 10. GOA
  {
    title: '3 BHK Portuguese Style Luxury Villa with Private Pool in Anjuna',
    description: 'Breathtaking 3 BHK Portuguese style luxury villa in Anjuna, North Goa. Includes private swimming pool, landscaped tropical gardens, open sun deck, fully equipped kitchen, and 5 minutes drive to Anjuna beach.',
    price: 120000,
    location: { city: 'Goa', address: 'Anjuna Beach Road, North Goa, Goa' },
    propertyType: 'Villa',
    bedrooms: 3,
    bathrooms: 3,
    area: 2700,
    amenities: ['24x7 Security', 'Swimming Pool', 'Covered Parking', 'Balcony', 'Furnished', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Oceanview Condo in Miramar, Panaji',
    description: 'Serene 2 BHK Smart Condo overlooking Mandovi river & Miramar beach. Infinite swimming pool, gym, sunset balcony, and Wi-Fi fiber connectivity.',
    price: 42000,
    location: { city: 'Goa', address: 'Miramar Circle, Panaji, Goa' },
    propertyType: 'Condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1150,
    amenities: ['24x7 Security', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Furnished'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '1 BHK Coastal Studio Flat near Baga Beach',
    description: 'Fully furnished 1 BHK Studio Flat 2 minutes walk from Baga beach. AC, kitchenette, balcony, scooter parking, and 24x7 power backup.',
    price: 25000,
    location: { city: 'Goa', address: 'Baga Creek Road, Calangute, Goa' },
    propertyType: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    area: 520,
    amenities: ['24x7 Security', 'Balcony', 'Furnished', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 11. KOCHI
  {
    title: '3 BHK Waterfront Villa on Bolgatty Island',
    description: 'Idyllic 3 BHK waterfront villa facing Kochi backwaters. Private boat jetty access, infinity garden, traditional Kerala architecture with teak wood roof, and modern bathrooms.',
    price: 95000,
    location: { city: 'Kochi', address: 'Bolgatty Island, Mulavukad, Kochi' },
    propertyType: 'Villa',
    bedrooms: 3,
    bathrooms: 3,
    area: 2800,
    amenities: ['24x7 Security', 'Covered Parking', 'Balcony', 'Furnished', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '2 BHK Backwater View Apartment in Marine Drive',
    description: 'Stunning 2 BHK flat on Marine Drive, Kochi. Arabian sea and Vembanad lake views, rooftop pool, health club, and 24-hour security.',
    price: 32000,
    location: { city: 'Kochi', address: 'Shanmugham Road, Marine Drive, Kochi' },
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1250,
    amenities: ['24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gym', 'Covered Parking', 'Balcony', 'Lift', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },

  // 12. CHANDIGARH
  {
    title: '4 BHK Luxury Villa in Sector 8',
    description: 'Palatial 4 BHK independent villa in Sector 8, Chandigarh. Front and back lawns, double height living hall, marble flooring, and 3 car garage.',
    price: 125000,
    location: { city: 'Chandigarh', address: 'Sector 8-B, Chandigarh' },
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    area: 3600,
    amenities: ['24x7 Security', 'Covered Parking', 'Balcony', 'Furnished', 'Pet Friendly', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
    ],
    status: 'approved'
  },
  {
    title: '3 BHK Independent Residential House in Sector 11',
    description: 'Charming 3 BHK independent house in Sector 11. Garden view, solar power, modern kitchen, and quiet green tree-lined street.',
    price: 55000,
    location: { city: 'Chandigarh', address: 'Sector 11-A, Chandigarh' },
    propertyType: 'House',
    bedrooms: 3,
    bathrooms: 3,
    area: 2400,
    amenities: ['Covered Parking', 'Balcony', 'Power Backup', 'Pet Friendly'],
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80'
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

    // 1. Create Default Admin User (ONLY 1 Admin)
    const admin = await User.create({
      name: 'Rajesh Kumar (Super Admin)',
      email: 'admin@househunt.com',
      password: 'adminpassword123',
      role: 'admin',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    });

    // 2. Create Single Property Owner (ONLY 1 Owner)
    const owner = await User.create({
      name: 'Priya Sharma (Property Owner)',
      email: 'owner@househunt.com',
      password: 'ownerpassword123',
      role: 'owner',
      phone: '+91 98112 34567',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    });

    // 3. Create Sample Rental Members (Multiple Tenants)
    const renter1 = await User.create({
      name: 'Rohan Mehta (Rental Member)',
      email: 'user@househunt.com',
      password: 'userpassword123',
      role: 'user',
      phone: '+91 91234 56789',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80'
    });

    const renter2 = await User.create({
      name: 'Sneha Patel (Rental Member)',
      email: 'sneha@househunt.com',
      password: 'snehapassword123',
      role: 'user',
      phone: '+91 98765 12345',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
    });

    const renter3 = await User.create({
      name: 'Rahul Verma (Rental Member)',
      email: 'rahul@househunt.com',
      password: 'rahulpassword123',
      role: 'user',
      phone: '+91 98123 45678',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
    });

    const renter4 = await User.create({
      name: 'Kavita Reddy (Rental Member)',
      email: 'kavita@househunt.com',
      password: 'kavitapassword123',
      role: 'user',
      phone: '+91 97654 32109',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    });

    const renter5 = await User.create({
      name: 'Amit Joshi (Rental Member)',
      email: 'amit@househunt.com',
      password: 'amitpassword123',
      role: 'user',
      phone: '+91 99112 23344',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80'
    });

    const renter6 = await User.create({
      name: 'Ananya Nair (Rental Member)',
      email: 'ananya@househunt.com',
      password: 'ananyapassword123',
      role: 'user',
      phone: '+91 98223 34455',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    });

    // Assign owner reference (single owner) to all properties
    const propertiesToInsert = indianPropertiesDataset.map((item) => ({
      ...item,
      owner: owner._id
    }));

    const insertedProperties = await Property.insertMany(propertiesToInsert);
    console.log(`Successfully seeded ${insertedProperties.length} realistic Indian Metropolitan properties for single owner across 12 cities.`);

    // 4. Create Sample Reservations for Rental Members
    const sampleProperty1 = insertedProperties[0];
    const sampleProperty2 = insertedProperties[4];
    const sampleProperty3 = insertedProperties[8];
    const today = new Date();

    await Booking.create({
      property: sampleProperty1._id,
      user: renter1._id,
      owner: owner._id,
      startDate: new Date(today.getFullYear(), today.getMonth() + 1, 1),
      endDate: new Date(today.getFullYear(), today.getMonth() + 1, 15),
      totalPrice: Math.round((14 * sampleProperty1.price) / 30),
      status: 'confirmed',
      notes: 'Rohan - Looking forward to moving into Powai flat!'
    });

    await Booking.create({
      property: sampleProperty2._id,
      user: renter2._id,
      owner: owner._id,
      startDate: new Date(today.getFullYear(), today.getMonth() + 1, 5),
      endDate: new Date(today.getFullYear(), today.getMonth() + 1, 20),
      totalPrice: Math.round((15 * sampleProperty2.price) / 30),
      status: 'confirmed',
      notes: 'Sneha - Looking forward to moving into Whitefield flat!'
    });

    await Booking.create({
      property: sampleProperty3._id,
      user: renter3._id,
      owner: owner._id,
      startDate: new Date(today.getFullYear(), today.getMonth() + 2, 1),
      endDate: new Date(today.getFullYear(), today.getMonth() + 2, 10),
      totalPrice: Math.round((9 * sampleProperty3.price) / 30),
      status: 'confirmed',
      notes: 'Rahul - Booking confirmed for Gurgaon stay.'
    });

    console.log('Created sample reservations for rental members.');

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
