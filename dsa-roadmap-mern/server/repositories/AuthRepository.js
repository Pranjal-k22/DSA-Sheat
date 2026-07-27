const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const Session = require('../models/Session');
const EmailVerification = require('../models/EmailVerification');
const PasswordReset = require('../models/PasswordReset');

class AuthRepository {
  async findUserByEmail(email) {
    if (!email) return null;
    return await User.findOne({ email: email.toLowerCase().trim() });
  }

  async findUserByUsername(username) {
    if (!username) return null;
    return await User.findOne({ username: username.toLowerCase().trim() });
  }

  async findUserById(id) {
    if (!id) return null;
    return await User.findById(id);
  }

  async createUser(userData) {
    const user = new User(userData);
    return await user.save();
  }

  async updateUser(id, updateData) {
    return await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async createRefreshToken(tokenData) {
    const refreshToken = new RefreshToken(tokenData);
    return await refreshToken.save();
  }

  async findRefreshToken(tokenHash) {
    return await RefreshToken.findOne({ tokenHash });
  }

  async revokeRefreshToken(tokenId, replacedByToken = null) {
    return await RefreshToken.findByIdAndUpdate(
      tokenId,
      { revoked: true, replacedByToken },
      { new: true }
    );
  }

  async revokeAllUserTokens(userId) {
    return await RefreshToken.updateMany(
      { userId, revoked: false },
      { revoked: true }
    );
  }

  async deleteExpiredTokens(userId) {
    return await RefreshToken.deleteMany({
      userId,
      $or: [
        { expiresAt: { $lt: new Date() } },
        { revoked: true }
      ]
    });
  }

  async createSession(sessionData) {
    const session = new Session(sessionData);
    return await session.save();
  }

  async updateSession(sessionId, updateData) {
    return await Session.findByIdAndUpdate(sessionId, updateData, { new: true });
  }

  async deleteSession(sessionId) {
    return await Session.findByIdAndDelete(sessionId);
  }

  async deleteSessionsByUserId(userId) {
    return await Session.deleteMany({ userId });
  }

  async getUserSessions(userId) {
    return await Session.find({ userId }).sort({ lastActive: -1 });
  }

  async createVerificationToken(data) {
    const verification = new EmailVerification(data);
    return await verification.save();
  }

  async consumeVerificationToken(tokenHash) {
    const record = await EmailVerification.findOne({ tokenHash, used: false, expiresAt: { $gt: new Date() } });
    if (!record) return null;
    record.used = true;
    await record.save();
    return record;
  }

  async createPasswordReset(data) {
    // Invalidate existing active tokens for this user
    await PasswordReset.updateMany({ userId: data.userId, used: false }, { used: true });
    const resetRecord = new PasswordReset(data);
    return await resetRecord.save();
  }

  async consumePasswordReset(tokenHash) {
    const record = await PasswordReset.findOne({ tokenHash, used: false, expiresAt: { $gt: new Date() } });
    if (!record) return null;
    record.used = true;
    await record.save();
    return record;
  }
}

module.exports = new AuthRepository();
