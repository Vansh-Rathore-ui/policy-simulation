import mongoose from 'mongoose';

const policySchema = new mongoose.Schema({
  taxRate:          { type: Number, default: 25 },   // 0–100 %
  healthcareFunding:{ type: Number, default: 50 },   // 0–100 %
  educationFunding: { type: Number, default: 50 },
  policeFunding:    { type: Number, default: 40 },
}, { _id: false });

const metricsSchema = new mongoose.Schema({
  population:      { type: Number, default: 100000 },
  gdpPerCapita:    { type: Number, default: 35000 },
  crimeRate:       { type: Number, default: 30 },    // per 1000
  happiness:       { type: Number, default: 60 },    // 0–100
  unemployment:    { type: Number, default: 8 },     // %
  lifeExpectancy:  { type: Number, default: 72 },
  literacyRate:    { type: Number, default: 80 },
}, { _id: false });

const roomSchema = new mongoose.Schema({
  name:       { type: String, required: true, unique: true },
  policies:   { type: policySchema, default: () => ({}) },
  metrics:    { type: metricsSchema, default: () => ({}) },
  tick:       { type: Number, default: 0 },
  createdAt:  { type: Date, default: Date.now },
  updatedAt:  { type: Date, default: Date.now },
});

export default mongoose.model('Room', roomSchema);