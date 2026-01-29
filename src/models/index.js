const mongoose = require('mongoose');

// Doctor Model
const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: { type: String, required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  experience: Number,
  qualification: String,
  consultationFee: Number,
  availability: [{
    day: String,
    startTime: String,
    endTime: String
  }],
  rating: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

// Department Model
const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  head: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  services: [String],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Appointment Model
const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  reason: String,
  status: { 
    type: String, 
    enum: ['scheduled', 'completed', 'cancelled', 'no-show'], 
    default: 'scheduled' 
  },
  notes: String
}, { timestamps: true });

// Prescription Model
const prescriptionSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    duration: String,
    instructions: String
  }],
  diagnosis: String,
  notes: String
}, { timestamps: true });

// Lab Test Model
const labTestSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  testName: { type: String, required: true },
  testType: String,
  status: { 
    type: String, 
    enum: ['ordered', 'in-progress', 'completed', 'cancelled'], 
    default: 'ordered' 
  },
  results: String,
  cost: Number,
  scheduledDate: Date,
  completedDate: Date
}, { timestamps: true });

// Billing Model
const billingSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    description: String,
    amount: Number,
    type: { type: String, enum: ['consultation', 'lab', 'medication', 'procedure'] }
  }],
  totalAmount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'paid', 'overdue', 'cancelled'], 
    default: 'pending' 
  },
  paymentMethod: String,
  paidDate: Date
}, { timestamps: true });

// Chat Message Model
const chatMessageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  message: { type: String, required: true },
  messageType: { 
    type: String, 
    enum: ['text', 'image', 'file', 'bot-response'], 
    default: 'text' 
  },
  isRead: { type: Boolean, default: false },
  sessionId: String
}, { timestamps: true });

module.exports = {
  Doctor: mongoose.model('Doctor', doctorSchema),
  Department: mongoose.model('Department', departmentSchema),
  Appointment: mongoose.model('Appointment', appointmentSchema),
  Prescription: mongoose.model('Prescription', prescriptionSchema),
  LabTest: mongoose.model('LabTest', labTestSchema),
  Billing: mongoose.model('Billing', billingSchema),
  ChatMessage: mongoose.model('ChatMessage', chatMessageSchema)
};