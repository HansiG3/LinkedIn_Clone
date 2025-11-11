// Quick local MongoDB connectivity tester (CommonJS)
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const uri = process.env.MONGO_URL || process.env.MONGO_URI;
console.log('Using Mongo URI:', uri);

if (!uri) {
  console.error('No Mongo URI found in environment (MONGO_URL or MONGO_URI).');
  process.exit(2);
}

console.log('Attempting to connect (5s timeout)...');
mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Mongoose connected successfully');
    process.exit(0);
  })
  .catch(err => {
    console.error('Mongoose connection error:');
    console.error(err && err.message ? err.message : err);
    if (err && err.stack) console.error(err.stack);
    process.exit(1);
  });
