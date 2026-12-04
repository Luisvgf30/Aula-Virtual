const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('Falta MONGODB_URI. Copia .env.example a .env y configura la conexión.');
  process.exit(1);
}

mongoose.connect(uri)
  .then(() => console.log('DB is connected'))
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  });
