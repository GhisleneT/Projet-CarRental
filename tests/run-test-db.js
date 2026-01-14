const mongoose = require('mongoose');

async function testDB() 
{
  try 
  {
    console.log("Connexion à MongoDB...");
    await mongoose.connect('mongodb://127.0.0.1:27017/testdb');
    console.log("Connexion réussie !");
  } catch (err) 
  {
    console.error("Erreur de connexion :", err);
  } finally 
  {
    await mongoose.connection.close();
    console.log("Connexion fermée.");
  }
}

testDB();
