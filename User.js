// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   firstname: {
//     type: String,
//     required: [true, 'Name is required'],
//     trim: true,
//     minLength: [2, 'Name must be at least 2 characters']
//   },
//   email: {
//     type: String,
//     required: [true, 'Email is required'],
//     trim: true,
//     unique: true,
//     match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
//   }
// }, {
//   timestamps: true, 
//   toJSON: { virtuals: true },
//   toObject: { virtuals: true }
// });

// userSchema.virtual('fullname').get(function(){
//   return this.name; // placeholder - always enhance this later
// });


// module.exports = mongoose.model('User', userSchema);


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minLength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Getter virtual for initials
userSchema.virtual('initials').get(function() {
  return this.name.split(' ').map(word => word[0]).join('').toUpperCase();
});

// Setter virtual for fullName
userSchema.virtual('fullName').set(function(value) {
  const name = value.trim();
  if (!name || name.length < 2) {
    throw new Error('Full name must be at least 2 characters');
  }
  this.name = name;
}).get(function() {
  return this.name;
});

module.exports = mongoose.model('User', userSchema);