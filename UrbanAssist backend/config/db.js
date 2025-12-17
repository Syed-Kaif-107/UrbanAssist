const mongoose = require('mongoose');

const configdb = async () => {
  try {
    const db = await mongoose.connect('mongodb+srv://varun:Pass123@cluster0.4sslo.mongodb.net/cityzen?retryWrites=true&w=majority', {
      socketTimeoutMS: 30000, // Increase to 30 seconds
      serverSelectionTimeoutMS: 30000, // Increase to 30 seconds
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to the database:', db.connection.name); 
  } catch (err) {
    console.error('Database connection error:', err);
  }
}

module.exports = configdb;
