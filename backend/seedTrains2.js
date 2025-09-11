const mongoose = require('mongoose');
const Train = require('./models/Train');
const trainsData = require('../trains2.json');
require('dotenv').config({ path: './config.env' });

const seedTrains = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing trains (optional - remove this line if you want to keep existing trains)
    // await Train.deleteMany({});
    // console.log('Cleared existing trains');

    // Check for existing trains to avoid duplicates
    const existingTrains = await Train.find({});
    const existingTrainNumbers = new Set(existingTrains.map(train => train.trainNumber));
    
    // Filter out trains that already exist
    const newTrains = trainsData.filter(train => !existingTrainNumbers.has(train.trainNumber));
    
    console.log(`Found ${existingTrains.length} existing trains`);
    console.log(`Adding ${newTrains.length} new trains`);

    if (newTrains.length === 0) {
      console.log('No new trains to add. All trains from trains2.json already exist in database.');
      return;
    }

    // Insert new trains
    const insertedTrains = await Train.insertMany(newTrains);
    console.log(`Successfully added ${insertedTrains.length} trains to the database`);

    // Display summary
    console.log('\n=== TRAIN ADDITION SUMMARY ===');
    insertedTrains.forEach(train => {
      console.log(`✓ ${train.trainName} (${train.trainNumber}) - ${train.source} to ${train.destination}`);
    });

    console.log(`\nTotal trains in database: ${existingTrains.length + insertedTrains.length}`);

  } catch (error) {
    console.error('Error seeding trains:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  }
};

// Run the seeding function
seedTrains();
