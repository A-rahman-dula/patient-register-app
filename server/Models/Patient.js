const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    firstName: { type: String, required: true , trim: true, minlength: 2 , maxlength: 50 },
    lastName: { type: String, required: true , trim: true, minlength: 2 , maxlength: 50 },
    age: { type: Number, required: true , min: 0 , max: 150 },
    gender: { type: String, required: true , enum: ['Male', 'Female', 'Other'] },
    address: { type: String, required: true , trim: true, minlength: 5 , maxlength: 200 },
    contactNumber: { type: String, required: true, trim: true, unique: true, index: true, length: 10 , match: /^[0-9]+$/ },
    medicalHistory: { type: String , trim: true, maxlength: 1000 },
}, { timestamps: true });

patientSchema.index({ contactNumber: 1 }, { unique: true });

module.exports = mongoose.model('Patient', patientSchema);