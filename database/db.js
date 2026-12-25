const mongoose = require('mongoose');
const URI = process.env.MONGO_URI;

mongoose.connect(URI)
  .then(() => console.log('database connected'))
  .catch((err) => console.error('database connection error:', err));
