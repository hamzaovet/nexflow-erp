import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'Password is required']
  },
  role: {
    type: String,
    enum: ['Admin', 'Sales_Rep', 'Purchasing_Officer', 'Inventory_Manager', 'Cashier', 'Demo'],
    default: 'Admin'
  },
  email: {
    type: String,
    required: false,
    default: null
  }
}, {
  timestamps: true
});

if (mongoose.models.User) {
  delete mongoose.models.User;
}
const User = mongoose.model('User', UserSchema);

export default User;
