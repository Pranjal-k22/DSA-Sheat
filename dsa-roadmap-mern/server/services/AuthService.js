const authRepository = require('../repositories/AuthRepository');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken
} = require('../utils/jwt');
const {
  hashPassword,
  comparePassword,
  checkPasswordStrength
} = require('../utils/password');
const {
  generateRandomToken,
  hashToken
} = require('../utils/crypto');
const {
  validateRegistration,
  validateLogin,
  validatePasswordReset
} = require('../validators/authValidator');
const {
  AuthenticationError,
  ValidationError,
  ConflictError,
  NotFoundError
} = require('../errors/AppError');

class AuthService {
  async register({ name, username, email, password }) {
    const validation = validateRegistration({ name, username, email, password });
    if (!validation.isValid) {
      throw new ValidationError('Invalid registration details', validation.errors);
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await authRepository.findUserByUsername(cleanUsername);
    if (existingUser) {
      throw new ConflictError('Username already taken');
    }

    const existingEmail = await authRepository.findUserByEmail(cleanEmail);
    if (existingEmail) {
      throw new ConflictError('Email address already registered');
    }

    const user = await authRepository.createUser({
      name: name.trim(),
      username: cleanUsername,
      email: cleanEmail,
      password,
      authProvider: 'local',
      avatar: '👨‍💻',
      isGuest: false
    });

    // Create verification token
    const rawVerificationToken = generateRandomToken(32);
    const tokenHash = hashToken(rawVerificationToken);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await authRepository.createVerificationToken({
      userId: user._id,
      tokenHash,
      expiresAt
    });

    const accessToken = generateAccessToken(user);

    return {
      user: this._sanitizeUser(user),
      accessToken,
      verificationToken: rawVerificationToken
    };
  }

  async login({ username, password, ip = '127.0.0.1', userAgent = 'Browser' }) {
    const validation = validateLogin({ username, password });
    if (!validation.isValid) {
      throw new ValidationError('Username and password are required', validation.errors);
    }

    const cleanInput = username.trim().toLowerCase();
    let user = await authRepository.findUserByUsername(cleanInput);
    if (!user) {
      user = await authRepository.findUserByEmail(cleanInput);
    }

    if (!user || !user.password) {
      throw new AuthenticationError('Invalid credentials provided');
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      throw new AuthenticationError('Invalid credentials provided');
    }

    user.lastLogin = new Date();
    await user.save();

    return await this._issueTokensAndSession(user, ip, userAgent);
  }

  async guestLogin({ ip = '127.0.0.1', userAgent = 'Browser' }) {
    const guestUsername = `guest_${Math.floor(10000 + Math.random() * 90000)}`;
    const guestEmail = `${guestUsername}@guest.local`;

    const user = await authRepository.createUser({
      name: 'Guest Explorer',
      username: guestUsername,
      email: guestEmail,
      avatar: '🥷',
      authProvider: 'guest',
      isGuest: true
    });

    return await this._issueTokensAndSession(user, ip, userAgent);
  }

  async googleLogin({ googleUser, ip = '127.0.0.1', userAgent = 'Browser' }) {
    if (!googleUser || !googleUser.email) {
      throw new ValidationError('Google user profile and email are required');
    }

    const cleanEmail = googleUser.email.trim().toLowerCase();
    let user = await authRepository.findUserByEmail(cleanEmail);

    if (!user) {
      const baseUsername = cleanEmail.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '_');
      let username = baseUsername;
      let counter = 1;
      while (await authRepository.findUserByUsername(username)) {
        username = `${baseUsername}_${counter++}`;
      }

      user = await authRepository.createUser({
        name: googleUser.name || baseUsername,
        username,
        email: cleanEmail,
        googleId: googleUser.googleId || `google_${Date.now()}`,
        picture: googleUser.picture || '',
        avatar: '🌐',
        authProvider: 'google',
        emailVerified: true
      });
    } else {
      if (!user.googleId) {
        user.googleId = googleUser.googleId || `google_${Date.now()}`;
        user.authProvider = 'google';
      }
      if (googleUser.picture && !user.picture) {
        user.picture = googleUser.picture;
      }
      user.lastLogin = new Date();
      await user.save();
    }

    return await this._issueTokensAndSession(user, ip, userAgent);
  }

  async refresh({ refreshToken, ip = '127.0.0.1', userAgent = 'Browser' }) {
    if (!refreshToken) {
      throw new AuthenticationError('Refresh token required');
    }

    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded || !decoded.tokenId) {
      throw new AuthenticationError('Invalid or expired refresh token');
    }

    const tokenHash = hashToken(refreshToken);
    const storedToken = await authRepository.findRefreshToken(tokenHash);

    if (!storedToken) {
      throw new AuthenticationError('Refresh token revoked or not found');
    }

    if (storedToken.revoked) {
      // Reuse Detection Security Pattern: Revoke all user tokens immediately
      await authRepository.revokeAllUserTokens(storedToken.userId);
      throw new AuthenticationError('Token reuse detected. All sessions revoked for security');
    }

    if (new Date() > storedToken.expiresAt) {
      throw new AuthenticationError('Refresh token expired');
    }

    const user = await authRepository.findUserById(storedToken.userId);
    if (!user || user.status !== 'active') {
      throw new AuthenticationError('User account inactive or unavailable');
    }

    // Rotate Token
    const rawNewRefreshToken = generateRandomToken(40);
    const newHash = hashToken(rawNewRefreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const newStorableToken = await authRepository.createRefreshToken({
      tokenHash: newHash,
      userId: user._id,
      expiresAt,
      createdByIP: ip,
      device: userAgent
    });

    await authRepository.revokeRefreshToken(storedToken._id, newHash);

    const accessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user, newStorableToken._id.toString());

    return {
      user: this._sanitizeUser(user),
      accessToken,
      refreshToken: newRefreshToken
    };
  }

  async logout({ refreshToken }) {
    if (!refreshToken) return { success: true };
    const tokenHash = hashToken(refreshToken);
    const storedToken = await authRepository.findRefreshToken(tokenHash);
    if (storedToken) {
      await authRepository.revokeRefreshToken(storedToken._id);
    }
    return { success: true };
  }

  async logoutAll({ userId }) {
    if (!userId) throw new ValidationError('User ID required');
    await authRepository.revokeAllUserTokens(userId);
    await authRepository.deleteSessionsByUserId(userId);
    return { success: true };
  }

  async verifyEmail({ token }) {
    if (!token) throw new ValidationError('Verification token required');
    const tokenHash = hashToken(token);
    const record = await authRepository.consumeVerificationToken(tokenHash);
    if (!record) {
      throw new ValidationError('Invalid or expired verification token');
    }
    await authRepository.updateUser(record.userId, { emailVerified: true });
    return { success: true, message: 'Email address verified successfully' };
  }

  async forgotPassword({ email }) {
    if (!email) throw new ValidationError('Email address required');
    const user = await authRepository.findUserByEmail(email);
    if (!user) {
      return { success: true, message: 'If the email exists, password reset instructions have been sent' };
    }

    const rawResetToken = generateRandomToken(32);
    const tokenHash = hashToken(rawResetToken);
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 mins

    await authRepository.createPasswordReset({
      userId: user._id,
      tokenHash,
      expiresAt
    });

    return {
      success: true,
      message: 'Password reset token generated successfully',
      resetToken: rawResetToken
    };
  }

  async resetPassword({ token, newPassword }) {
    const validation = validatePasswordReset({ token, newPassword });
    if (!validation.isValid) {
      throw new ValidationError('Invalid password reset payload', validation.errors);
    }

    const tokenHash = hashToken(token);
    const record = await authRepository.consumePasswordReset(tokenHash);
    if (!record) {
      throw new ValidationError('Invalid or expired reset token');
    }

    await authRepository.updateUser(record.userId, { password: newPassword });
    await authRepository.revokeAllUserTokens(record.userId);

    return { success: true, message: 'Password reset successfully. Please login with your new password.' };
  }

  async upgradeGuest({ guestUserId, name, username, email, password }) {
    const guestUser = await authRepository.findUserById(guestUserId);
    if (!guestUser || !guestUser.isGuest) {
      throw new ValidationError('User is not a valid guest account');
    }

    const validation = validateRegistration({ name, username, email, password });
    if (!validation.isValid) {
      throw new ValidationError('Invalid user details for upgrade', validation.errors);
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await authRepository.findUserByUsername(cleanUsername);
    if (existingUser && existingUser._id.toString() !== guestUserId) {
      throw new ConflictError('Username already taken');
    }

    const existingEmail = await authRepository.findUserByEmail(cleanEmail);
    if (existingEmail && existingEmail._id.toString() !== guestUserId) {
      throw new ConflictError('Email already registered');
    }

    guestUser.name = name.trim();
    guestUser.username = cleanUsername;
    guestUser.email = cleanEmail;
    guestUser.password = password;
    guestUser.isGuest = false;
    guestUser.authProvider = 'local';
    await guestUser.save();

    return {
      user: this._sanitizeUser(guestUser),
      message: 'Guest account successfully upgraded to permanent account'
    };
  }

  async getCurrentUser(userId) {
    const user = await authRepository.findUserById(userId);
    if (!user) throw new NotFoundError('User not found');
    return this._sanitizeUser(user);
  }

  async getUserSessions(userId) {
    return await authRepository.getUserSessions(userId);
  }

  async deleteSession({ userId, sessionId }) {
    const session = await authRepository.getUserSessions(userId);
    const target = session.find(s => s._id.toString() === sessionId);
    if (!target) throw new NotFoundError('Session not found');
    await authRepository.deleteSession(sessionId);
    return { success: true };
  }

  async _issueTokensAndSession(user, ip, userAgent) {
    const rawRefreshToken = generateRandomToken(40);
    const tokenHash = hashToken(rawRefreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const storedToken = await authRepository.createRefreshToken({
      tokenHash,
      userId: user._id,
      expiresAt,
      createdByIP: ip,
      device: userAgent
    });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user, storedToken._id.toString());

    await authRepository.createSession({
      userId: user._id,
      refreshTokenId: storedToken._id,
      ip,
      userAgent,
      deviceName: userAgent.includes('Mobile') ? 'Mobile Device' : 'Desktop',
      browser: userAgent.includes('Chrome') ? 'Chrome' : (userAgent.includes('Firefox') ? 'Firefox' : 'Browser')
    });

    return {
      user: this._sanitizeUser(user),
      accessToken,
      refreshToken
    };
  }

  _sanitizeUser(user) {
    return {
      id: user._id ? user._id.toString() : user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      picture: user.picture,
      role: user.role,
      status: user.status,
      emailVerified: user.emailVerified,
      isGuest: user.isGuest,
      authProvider: user.authProvider,
      createdAt: user.createdAt
    };
  }
}

module.exports = new AuthService();
