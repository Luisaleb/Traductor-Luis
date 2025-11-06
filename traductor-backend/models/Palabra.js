const mongoose = require('mongoose');

const PalabraSchema = new mongoose.Schema({
  espanol: { type: String, required: true },
  ingles: { type: String, required: true }
});

module.exports = mongoose.model('Palabra', PalabraSchema);
