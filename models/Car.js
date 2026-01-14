const mongoose = require('mongoose');

const carSchema = new mongoose.Schema
(
  {
    name: 
    {
      type: String,
      required: true,
      trim: true
    },
    engine: 
    {
      type: String,
      required: true,
      trim: true
    },
    year: 
    {
      type: Number,
      required: true
    },
    price: 
    {
      type: Number,
      required: true,
      min: 0
    },
    brand: 
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Brand',
      required: true
    },
    reserved: 
    {       
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);
