const mongoose = require('mongoose')
 
const credentialSchema=new mongoose.Schema({
   email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    validate: {
      validator: value => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value),
      message: 'Invalid email format'
    }
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 8, 
    maxlength: 16, 
    validate: {
      validator: value => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value),
      message: 'Password must start with uppercase, lowercase, special character, digit, and be 8 characters long'
    }
  }
})
const credentials = mongoose.model('credentials', credentialSchema);
module.exports = credentials;