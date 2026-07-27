const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  email: { type: String, lowercase: true, trim: true, index: true },
  password: { type: String },
  googleId: { type: String, index: true },
  picture: { type: String },
  authProvider: { type: String, default: 'local', enum: ['local', 'google', 'guest'] },
  avatar: { type: String, default: '👨‍💻' },
  role: { type: String, default: 'user', enum: ['user', 'admin'] },
  status: { type: String, default: 'active', enum: ['active', 'suspended', 'deactivated'] },
  emailVerified: { type: Boolean, default: false },
  isGuest: { type: Boolean, default: false },
  lastLogin: { type: Date }
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.password || !this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
