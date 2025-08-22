// const mongoose = require('mongoose');

// const TaskSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: [true, 'Task title is required'],
//     trim: true,
//     minLength: [3, 'Title must be at least 3 characters'],
//     validate: {
//       validator: async function(value) {
//         const task = await this.constructor.findOne({ 
//           title: value, 
//           userId: this.userId, 
//           isDeleted: false 
//         });
//         return !task; // Return true if no duplicate title for this user
//       },
//       message: 'Task title must be unique for this user'
//     }
//   },
//   completed: {
//     type: Boolean,
//     default: false
//   },
//  isDeleted: {
//     type: Boolean,
//     default: false,
//     index: true // Optimize queries on isDeleted
//   },
//   category: {
//     type: String,
//     enum: {
//       values: ['School', 'Work', 'Personal', 'Other'],
//       message: 'Invalid category. Must be School, Work, Personal, or Other'
//     },
//     default: 'Other'
//   },
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: [true, 'Task must be associated with a user']
//   }
// }, {
//   timestamps: true, // Adds createdAt and updatedAt field
//   toJSON: {virtuals: true}, //  // Include virtuals in JSON output
//   toObject: {virtuals: true}
// });

// // virtual

// TaskSchema.virtual('fullDescription').get(function(){
//   return `${this.title} (${this.category})`;
// });

// module.exports = mongoose.model('Task', TaskSchema);


const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    minLength: [3, 'Title must be at least 3 characters'],
    validate: {
      validator: async function(value) {
        const task = await this.constructor.findOne({ 
          title: value, 
          userId: this.userId, 
          isDeleted: false 
        });
        return !task;
      },
      message: 'Task title must be unique for this user'
    }
  },
  completed: {
    type: Boolean,
    default: false
  },
  isDeleted: {
    type: Boolean,
    default: false,
    index: true
  },
  category: {
    type: String,
    enum: {
      values: ['School', 'Work', 'Personal', 'Other'],
      message: 'Invalid category. Must be School, Work, Personal, or Other'
    },
    default: 'Other'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Task must be associated with a user']
  },
  priority: {
    type: Number,
    default: 1, // 1=Low, 2=Medium, 3=High
    min: [1, 'Priority must be between 1 and 3'],
    max: [3, 'Priority must be between 1 and 3']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Getter virtuals
taskSchema.virtual('fullDescription').get(function() {
  return `${this.title} (${this.category})`;
});

taskSchema.virtual('status').get(function() {
  return this.completed ? 'Completed' : 'Pending';
});

taskSchema.virtual('dueStatus').get(function() {
  const daysOld = Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
  return daysOld > 7 ? 'Overdue' : 'On Track';
});

// Setter virtual for priorityLevel
taskSchema.virtual('priorityLevel').set(function(value) {
  const priorities = { low: 1, medium: 2, high: 3 };
  const priority = priorities[value.toLowerCase()];
  if (!priority) {
    throw new Error('Invalid priority level. Must be Low, Medium, or High');
  }
  this.priority = priority;
}).get(function() {
  const levels = { 1: 'Low', 2: 'Medium', 3: 'High' };
  return levels[this.priority] || 'Low';
});

module.exports = mongoose.model('Task', taskSchema);