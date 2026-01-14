const mongoose = require('mongoose');

const connectDB = async () => 
{
  try 
  {
    await mongoose.connect('mongodb://localhost:27017/car_rental');
    console.log('Connected to MongoDB Car Rental database');
  } catch (err) 
  {
    console.error('Error connecting to MongoDB Car Rental database:', err);
  }
};

module.exports = connectDB;