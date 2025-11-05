import mongoose from 'mongoose';
import dotenv from 'dotenv';
import PGListing from './models/PGListing.js';
import RoommatePost from './models/RoommatePost.js';

dotenv.config();

const dummyPGListings = [
  {
    pgName: "Sunrise PG",
    rent: 8000,
    address: "123 MG Road, Near Pune Railway Station",
    city: "Pune",
    ownerName: "Rajesh Kumar",
    contactNumber: "9876543210",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "2 km"
    },
    ratings: [
      { userId: "user1", value: 5 },
      { userId: "user2", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    location: "📍 Pune Railway Station",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Pune+Railway+Station+MG+Road"
  },
  {
    pgName: "Happy Stay",
    rent: 6500,
    address: "45 College Road, Karvenagar",
    city: "Pune",
    ownerName: "Priya Sharma",
    contactNumber: "9765432108",
    amenities: {
      wifi: true,
      ac: false,
      foodAvailable: false,
      distance: "3 km"
    },
    ratings: [
      { userId: "user3", value: 3 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
    location: "📍 Pune Railway Station",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Karvenagar+College+Road+Pune"
  },
  {
    pgName: "Elite Residency",
    rent: 12000,
    address: "789 IT Park Road",
    city: "Mumbai",
    ownerName: "Amit Patel",
    contactNumber: "9123456789",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "1.5 km"
    },
    ratings: [
      { userId: "user4", value: 5 },
      { userId: "user5", value: 4 },
      { userId: "user6", value: 5 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    location: "📍 IT Park, Andheri",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=IT+Park+Andheri+Mumbai"
  },
  {
    pgName: "Cosy Corner",
    rent: 7000,
    address: "321 University Street",
    city: "Delhi",
    ownerName: "Sunita Reddy",
    contactNumber: "9988776655",
    amenities: {
      wifi: true,
      ac: false,
      foodAvailable: true,
      distance: "2.5 km"
    },
    ratings: [
      { userId: "user7", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
    location: "📍 Delhi University",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Delhi+University+Campus"
  },
  {
    pgName: "Modern Abode",
    rent: 9500,
    address: "567 Tech Street, Electronic City",
    city: "Bangalore",
    ownerName: "Rahul Mehta",
    contactNumber: "9876512340",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: false,
      distance: "1 km"
    },
    ratings: [
      { userId: "user8", value: 4 },
      { userId: "user9", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
    location: "📍 Electronic City",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Electronic+City+Bangalore"
  },
  {
    pgName: "Green Valley",
    rent: 8500,
    address: "890 Hitech City",
    city: "Hyderabad",
    ownerName: "Kiran Rao",
    contactNumber: "9556677889",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "2 km"
    },
    ratings: [
      { userId: "user10", value: 5 },
      { userId: "user11", value: 5 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    location: "📍 Hitech City",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Hitech+City+Hyderabad"
  },
  {
    pgName: "Royal Comfort",
    rent: 11000,
    address: "456 Park Street, Koramangala",
    city: "Bangalore",
    ownerName: "Vikram Singh",
    contactNumber: "9887766554",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "3 km"
    },
    ratings: [
      { userId: "user12", value: 4 },
      { userId: "user13", value: 5 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    location: "📍 Koramangala",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Koramangala+Bangalore"
  },
  {
    pgName: "Student Paradise",
    rent: 7200,
    address: "234 BTM Layout, 1st Stage",
    city: "Bangalore",
    ownerName: "Lakshmi Menon",
    contactNumber: "9776655443",
    amenities: {
      wifi: true,
      ac: false,
      foodAvailable: true,
      distance: "2 km"
    },
    ratings: [
      { userId: "user14", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1502780402662-acc01917161a?w=800",
    location: "📍 BTM Layout",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=BTM+Layout+Bangalore"
  },
  {
    pgName: "Ocean View PG",
    rent: 9800,
    address: "789 Juhu Beach Road",
    city: "Mumbai",
    ownerName: "Raj Mehta",
    contactNumber: "9665544332",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "1 km"
    },
    ratings: [
      { userId: "user15", value: 5 },
      { userId: "user16", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    location: "📍 Juhu Beach",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Juhu+Beach+Mumbai"
  },
  {
    pgName: "Metro Heights",
    rent: 7500,
    address: "123 Metro Station Road",
    city: "Mumbai",
    ownerName: "Anita Desai",
    contactNumber: "9554433221",
    amenities: {
      wifi: true,
      ac: false,
      foodAvailable: false,
      distance: "0.5 km"
    },
    ratings: [
      { userId: "user17", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    location: "📍 Andheri Metro",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Andheri+Metro+Station+Mumbai"
  },
  {
    pgName: "Peaceful Abode",
    rent: 6800,
    address: "567 Defence Colony",
    city: "Delhi",
    ownerName: "Pradeep Kumar",
    contactNumber: "9443322110",
    amenities: {
      wifi: true,
      ac: false,
      foodAvailable: true,
      distance: "2.5 km"
    },
    ratings: [
      { userId: "user18", value: 3 },
      { userId: "user19", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    location: "📍 Defence Colony",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Defence+Colony+Delhi"
  },
  {
    pgName: "Elite Stay",
    rent: 13000,
    address: "890 Connaught Place",
    city: "Delhi",
    ownerName: "Manish Chopra",
    contactNumber: "9332211098",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "1 km"
    },
    ratings: [
      { userId: "user20", value: 5 },
      { userId: "user21", value: 5 },
      { userId: "user22", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    location: "📍 Connaught Place",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Connaught+Place+Delhi"
  },
  {
    pgName: "Tech Hub PG",
    rent: 8900,
    address: "321 Baner Road",
    city: "Pune",
    ownerName: "Sanjay Verma",
    contactNumber: "9221109876",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: false,
      distance: "1.5 km"
    },
    ratings: [
      { userId: "user23", value: 4 },
      { userId: "user24", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800",
    location: "📍 Baner",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Baner+Pune"
  },
  {
    pgName: "Garden View",
    rent: 7600,
    address: "654 Viman Nagar",
    city: "Pune",
    ownerName: "Neha Patel",
    contactNumber: "9110098765",
    amenities: {
      wifi: true,
      ac: false,
      foodAvailable: true,
      distance: "2 km"
    },
    ratings: [
      { userId: "user25", value: 4 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800",
    location: "📍 Viman Nagar",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Viman+Nagar+Pune"
  },
  {
    pgName: "Cyber Towers",
    rent: 14000,
    address: "789 Gachibowli",
    city: "Hyderabad",
    ownerName: "Ravi Reddy",
    contactNumber: "9009987654",
    amenities: {
      wifi: true,
      ac: true,
      foodAvailable: true,
      distance: "0.8 km"
    },
    ratings: [
      { userId: "user26", value: 5 },
      { userId: "user27", value: 5 }
    ],
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    location: "📍 Gachibowli",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Gachibowli+Hyderabad"
  }
  ,
  {
    pgName: "City Center Stay",
    rent: 8200,
    address: "12 Park Street",
    city: "Kolkata",
    ownerName: "Soumik Ghosh",
    contactNumber: "9830012345",
    amenities: { wifi: true, ac: false, foodAvailable: true, distance: "1.2 km" },
    ratings: [ { userId: "u28", value: 4 } ],
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
    location: "📍 Park Street",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Park+Street+Kolkata"
  },
  {
    pgName: "Lake View Residency",
    rent: 9000,
    address: "44 Hussain Sagar Road",
    city: "Hyderabad",
    ownerName: "Sameera Khan",
    contactNumber: "9849098490",
    amenities: { wifi: true, ac: true, foodAvailable: false, distance: "0.9 km" },
    ratings: [ { userId: "u29", value: 5 }, { userId: "u30", value: 4 } ],
    imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    location: "📍 Hussain Sagar",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Hussain+Sagar+Hyderabad"
  },
  {
    pgName: "Airport Comfort PG",
    rent: 7800,
    address: "Plot 7, Airport Road",
    city: "Ahmedabad",
    ownerName: "Nirav Shah",
    contactNumber: "9825011223",
    amenities: { wifi: true, ac: false, foodAvailable: true, distance: "3.2 km" },
    ratings: [ ],
    imageUrl: "https://images.unsplash.com/photo-1582582621959-48d0b2b023f4?w=800",
    location: "📍 Airport Road",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Ahmedabad+Airport+Road"
  }
];

const dummyRoommatePosts = [
  {
    name: "Arjun Singh",
    genderPreference: "Male",
    rentShare: 7000,
    location: "Near Pune Railway Station",
    city: "Pune",
    contactNumber: "9823456789",
    description: "Looking for a responsible male roommate. Shared 2BHK apartment with all modern amenities."
  },
  {
    name: "Priyanka Verma",
    genderPreference: "Female",
    rentShare: 8000,
    location: "Karvenagar",
    city: "Pune",
    contactNumber: "9765432101",
    description: "Seeking a female roommate for a beautiful 2BHK flat. Well-maintained and clean space."
  },
  {
    name: "Rohit Agarwal",
    genderPreference: "Any",
    rentShare: 9000,
    location: "IT Park",
    city: "Mumbai",
    contactNumber: "9123678901",
    description: "3BHK shared accommodation. Looking for a roommate. Study-friendly environment."
  },
  {
    name: "Anjali Menon",
    genderPreference: "Female",
    rentShare: 7500,
    location: "University Area",
    city: "Delhi",
    contactNumber: "9988112233",
    description: "1BHK shared flat for students. Clean, secure, and close to campus."
  },
  {
    name: "Vikram Joshi",
    genderPreference: "Male",
    rentShare: 8500,
    location: "Electronic City",
    city: "Bangalore",
    contactNumber: "9876543201",
    description: "Spacious 2BHK apartment. Looking for a male professional roommate."
  },
  {
    name: "Sneha Iyer",
    genderPreference: "Female",
    rentShare: 7000,
    location: "Koramangala",
    city: "Bangalore",
    contactNumber: "9876501234",
    description: "Seeking tidy female roommate, close to cafes and bus stop."
  },
  {
    name: "Harsh Gupta",
    genderPreference: "Any",
    rentShare: 9500,
    location: "Andheri East",
    city: "Mumbai",
    contactNumber: "9819123456",
    description: "2BHK near metro, furnished, split bills equally."
  },
  {
    name: "Ali Rehman",
    genderPreference: "Male",
    rentShare: 8000,
    location: "Gachibowli",
    city: "Hyderabad",
    contactNumber: "9000001111",
    description: "IT professional, prefers non-smoker, peaceful ambiance."
  },
  {
    name: "Ritika Jain",
    genderPreference: "Female",
    rentShare: 8500,
    location: "Connaught Place",
    city: "Delhi",
    contactNumber: "9898989898",
    description: "Central location, safe building, looking for working professional."
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/staymate', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await PGListing.deleteMany({});
    await RoommatePost.deleteMany({});
    console.log('Cleared existing data');
    
    // Insert dummy data
    const pgListings = await PGListing.insertMany(dummyPGListings);
    const roommatePosts = await RoommatePost.insertMany(dummyRoommatePosts);
    
    console.log(`Inserted ${pgListings.length} PG listings`);
    console.log(`Inserted ${roommatePosts.length} roommate posts`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
