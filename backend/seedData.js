const mongoose = require('mongoose');
const Train = require('./models/Train');
const User = require('./models/User');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/railway_booking', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Sample train data
const trainData = [
  {
    trainNumber: '12301',
    trainName: 'Rajdhani Express',
    source: 'New Delhi',
    destination: 'Mumbai Central',
    departureTime: '16:55',
    arrivalTime: '08:15',
    duration: '15h 20m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 50, availableSeats: 50, fare: 4500 },
      { class: '2AC', totalSeats: 100, availableSeats: 100, fare: 2800 },
      { class: '3AC', totalSeats: 150, availableSeats: 150, fare: 1800 },
      { class: 'Sleeper', totalSeats: 200, availableSeats: 200, fare: 800 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12302',
    trainName: 'Rajdhani Express',
    source: 'Mumbai Central',
    destination: 'New Delhi',
    departureTime: '16:55',
    arrivalTime: '08:15',
    duration: '15h 20m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 50, availableSeats: 50, fare: 4500 },
      { class: '2AC', totalSeats: 100, availableSeats: 100, fare: 2800 },
      { class: '3AC', totalSeats: 150, availableSeats: 150, fare: 1800 },
      { class: 'Sleeper', totalSeats: 200, availableSeats: 200, fare: 800 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12309',
    trainName: 'Rajdhani Express',
    source: 'New Delhi',
    destination: 'Bangalore City',
    departureTime: '20:00',
    arrivalTime: '22:30',
    duration: '26h 30m',
    daysOfOperation: ['Monday', 'Wednesday', 'Friday'],
    seats: [
      { class: '1AC', totalSeats: 40, availableSeats: 40, fare: 5200 },
      { class: '2AC', totalSeats: 80, availableSeats: 80, fare: 3200 },
      { class: '3AC', totalSeats: 120, availableSeats: 120, fare: 2200 },
      { class: 'Sleeper', totalSeats: 180, availableSeats: 180, fare: 1000 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12310',
    trainName: 'Rajdhani Express',
    source: 'Bangalore City',
    destination: 'New Delhi',
    departureTime: '20:00',
    arrivalTime: '22:30',
    duration: '26h 30m',
    daysOfOperation: ['Tuesday', 'Thursday', 'Saturday'],
    seats: [
      { class: '1AC', totalSeats: 40, availableSeats: 40, fare: 5200 },
      { class: '2AC', totalSeats: 80, availableSeats: 80, fare: 3200 },
      { class: '3AC', totalSeats: 120, availableSeats: 120, fare: 2200 },
      { class: 'Sleeper', totalSeats: 180, availableSeats: 180, fare: 1000 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12351',
    trainName: 'Shatabdi Express',
    source: 'New Delhi',
    destination: 'Bhopal',
    departureTime: '06:00',
    arrivalTime: '14:30',
    duration: '8h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 30, availableSeats: 30, fare: 2800 },
      { class: '2AC', totalSeats: 60, availableSeats: 60, fare: 1800 },
      { class: '3AC', totalSeats: 90, availableSeats: 90, fare: 1200 },
      { class: 'Sleeper', totalSeats: 120, availableSeats: 120, fare: 600 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12352',
    trainName: 'Shatabdi Express',
    source: 'Bhopal',
    destination: 'New Delhi',
    departureTime: '15:30',
    arrivalTime: '00:00',
    duration: '8h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 30, availableSeats: 30, fare: 2800 },
      { class: '2AC', totalSeats: 60, availableSeats: 60, fare: 1800 },
      { class: '3AC', totalSeats: 90, availableSeats: 90, fare: 1200 },
      { class: 'Sleeper', totalSeats: 120, availableSeats: 120, fare: 600 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12371',
    trainName: 'Duronto Express',
    source: 'Kolkata',
    destination: 'Mumbai Central',
    departureTime: '23:00',
    arrivalTime: '05:30',
    duration: '30h 30m',
    daysOfOperation: ['Monday', 'Wednesday', 'Friday'],
    seats: [
      { class: '1AC', totalSeats: 35, availableSeats: 35, fare: 4800 },
      { class: '2AC', totalSeats: 70, availableSeats: 70, fare: 3000 },
      { class: '3AC', totalSeats: 105, availableSeats: 105, fare: 2000 },
      { class: 'Sleeper', totalSeats: 140, availableSeats: 140, fare: 900 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12372',
    trainName: 'Duronto Express',
    source: 'Mumbai Central',
    destination: 'Kolkata',
    departureTime: '23:00',
    arrivalTime: '05:30',
    duration: '30h 30m',
    daysOfOperation: ['Tuesday', 'Thursday', 'Saturday'],
    seats: [
      { class: '1AC', totalSeats: 35, availableSeats: 35, fare: 4800 },
      { class: '2AC', totalSeats: 70, availableSeats: 70, fare: 3000 },
      { class: '3AC', totalSeats: 105, availableSeats: 105, fare: 2000 },
      { class: 'Sleeper', totalSeats: 140, availableSeats: 140, fare: 900 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12426',
    trainName: 'Rajdhani Express',
    source: 'New Delhi',
    destination: 'Ahmedabad',
    departureTime: '18:30',
    arrivalTime: '08:00',
    duration: '13h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 45, availableSeats: 45, fare: 3800 },
      { class: '2AC', totalSeats: 90, availableSeats: 90, fare: 2400 },
      { class: '3AC', totalSeats: 135, availableSeats: 135, fare: 1600 },
      { class: 'Sleeper', totalSeats: 180, availableSeats: 180, fare: 700 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12425',
    trainName: 'Rajdhani Express',
    source: 'Ahmedabad',
    destination: 'New Delhi',
    departureTime: '18:30',
    arrivalTime: '08:00',
    duration: '13h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 45, availableSeats: 45, fare: 3800 },
      { class: '2AC', totalSeats: 90, availableSeats: 90, fare: 2400 },
      { class: '3AC', totalSeats: 135, availableSeats: 135, fare: 1600 },
      { class: 'Sleeper', totalSeats: 180, availableSeats: 180, fare: 700 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12701',
    trainName: 'Hyderabad Express',
    source: 'Hyderabad',
    destination: 'Chennai Central',
    departureTime: '17:30',
    arrivalTime: '06:00',
    duration: '12h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Thursday', 'Saturday'],
    seats: [
      { class: '1AC', totalSeats: 40, availableSeats: 40, fare: 3200 },
      { class: '2AC', totalSeats: 80, availableSeats: 80, fare: 2000 },
      { class: '3AC', totalSeats: 120, availableSeats: 120, fare: 1500 },
      { class: 'Sleeper', totalSeats: 180, availableSeats: 180, fare: 700 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12702',
    trainName: 'Hyderabad Express',
    source: 'Chennai Central',
    destination: 'Hyderabad',
    departureTime: '20:00',
    arrivalTime: '08:15',
    duration: '12h 15m',
    daysOfOperation: ['Tuesday', 'Wednesday', 'Friday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 40, availableSeats: 40, fare: 3200 },
      { class: '2AC', totalSeats: 80, availableSeats: 80, fare: 2000 },
      { class: '3AC', totalSeats: 120, availableSeats: 120, fare: 1500 },
      { class: 'Sleeper', totalSeats: 180, availableSeats: 180, fare: 700 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12764',
    trainName: 'Padmavati Express',
    source: 'Vijayawada',
    destination: 'Tirupati',
    departureTime: '21:00',
    arrivalTime: '06:00',
    duration: '9h 00m',
    daysOfOperation: ['Monday', 'Wednesday', 'Friday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 30, availableSeats: 30, fare: 2500 },
      { class: '2AC', totalSeats: 60, availableSeats: 60, fare: 1500 },
      { class: '3AC', totalSeats: 100, availableSeats: 100, fare: 1100 },
      { class: 'Sleeper', totalSeats: 150, availableSeats: 150, fare: 500 }
    ],
    status: 'Active'
  },

  // ---- Tamil Nadu & Kerala ----
  {
    trainNumber: '12623',
    trainName: 'Trivandrum Express',
    source: 'Chennai Central',
    destination: 'Trivandrum Central',
    departureTime: '15:00',
    arrivalTime: '08:30',
    duration: '17h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday'],
    seats: [
      { class: '1AC', totalSeats: 35, availableSeats: 35, fare: 3800 },
      { class: '2AC', totalSeats: 70, availableSeats: 70, fare: 2300 },
      { class: '3AC', totalSeats: 110, availableSeats: 110, fare: 1600 },
      { class: 'Sleeper', totalSeats: 160, availableSeats: 160, fare: 750 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '12624',
    trainName: 'Trivandrum Express',
    source: 'Trivandrum Central',
    destination: 'Chennai Central',
    departureTime: '19:00',
    arrivalTime: '10:30',
    duration: '15h 30m',
    daysOfOperation: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 35, availableSeats: 35, fare: 3800 },
      { class: '2AC', totalSeats: 70, availableSeats: 70, fare: 2300 },
      { class: '3AC', totalSeats: 110, availableSeats: 110, fare: 1600 },
      { class: 'Sleeper', totalSeats: 160, availableSeats: 160, fare: 750 }
    ],
    status: 'Active'
  },
  {
    trainNumber: '16301',
    trainName: 'Venad Express',
    source: 'Trivandrum Central',
    destination: 'Ernakulam',
    departureTime: '05:30',
    arrivalTime: '12:30',
    duration: '7h 00m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 20, availableSeats: 20, fare: 2000 },
      { class: '2AC', totalSeats: 40, availableSeats: 40, fare: 1200 },
      { class: '3AC', totalSeats: 80, availableSeats: 80, fare: 900 },
      { class: 'Sleeper', totalSeats: 120, availableSeats: 120, fare: 400 }
    ],
    status: 'Active'
  },

  // ---- Assam & North East ----
  {
    trainNumber: '15959',
    trainName: 'Kamrup Express',
    source: 'Howrah',
    destination: 'Dibrugarh',
    departureTime: '18:00',
    arrivalTime: '06:00',
    duration: '36h 00m',
    daysOfOperation: ['Monday', 'Wednesday', 'Friday'],
    seats: [
      { class: '1AC', totalSeats: 25, availableSeats: 25, fare: 4200 },
      { class: '2AC', totalSeats: 50, availableSeats: 50, fare: 2600 },
      { class: '3AC', totalSeats: 80, availableSeats: 80, fare: 1800 },
      { class: 'Sleeper', totalSeats: 150, availableSeats: 150, fare: 700 }
    ],
    status: 'Active'
  },

  // ---- Punjab & Delhi ----
  {
    trainNumber: '12031',
    trainName: 'Amritsar Shatabdi',
    source: 'New Delhi',
    destination: 'Amritsar',
    departureTime: '07:20',
    arrivalTime: '13:25',
    duration: '6h 05m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 30, availableSeats: 30, fare: 2400 },
      { class: '2AC', totalSeats: 60, availableSeats: 60, fare: 1500 },
      { class: '3AC', totalSeats: 90, availableSeats: 90, fare: 1000 },
      { class: 'Sleeper', totalSeats: 120, availableSeats: 120, fare: 500 }
    ],
    status: 'Active'
  },

  // ---- Gujarat ----
  {
    trainNumber: '22953',
    trainName: 'Gujarat Express',
    source: 'Ahmedabad',
    destination: 'Mumbai Central',
    departureTime: '14:00',
    arrivalTime: '21:30',
    duration: '7h 30m',
    daysOfOperation: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    seats: [
      { class: '1AC', totalSeats: 40, availableSeats: 40, fare: 3000 },
      { class: '2AC', totalSeats: 80, availableSeats: 80, fare: 1800 },
      { class: '3AC', totalSeats: 120, availableSeats: 120, fare: 1300 },
      { class: 'Sleeper', totalSeats: 160, availableSeats: 160, fare: 600 }
    ],
    status: 'Active'
  }
];

// Sample admin user
const adminUser = {
  username: 'admin',
  email: 'admin@railway.com',
  password: 'admin123',
  phone: '9876543210',
  role: 'admin',
  address: {
    street: 'Admin Street',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001'
  }
};

// Seed function
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Train.deleteMany({});
    await User.deleteMany({ email: adminUser.email });

    // Insert train data
    const trains = await Train.insertMany(trainData);
    console.log(`✅ ${trains.length} trains seeded successfully`);

    // Create admin user
    const admin = await User.create(adminUser);
    console.log(`✅ Admin user created: ${admin.email}`);

    console.log('🎉 Database seeded successfully!');
    console.log('\n📋 Sample Data:');
    console.log('- Trains: 10 trains with different routes');
    console.log('- Admin User: admin@railway.com / admin123');
    console.log('\n🚀 You can now start the application!');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

// Run seed function
seedDatabase(); 