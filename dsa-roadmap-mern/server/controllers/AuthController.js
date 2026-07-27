const authService = require('../services/AuthService');
const { sendSuccess } = require('../utils/response');
const { setRefreshCookie, clearRefreshCookie } = require('../utils/cookies');

class AuthController {
  async register(req, res, next) {
    try {
      const { name, username, email, password } = req.body;
      const result = await authService.register({ name, username, email, password });
      sendSuccess(res, 201, 'User registered successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { username, password } = req.body;
      const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'] || 'Browser';

      const result = await authService.login({ username, password, ip, userAgent });

      setRefreshCookie(res, result.refreshToken);

      sendSuccess(res, 200, 'Login successful', {
        user: result.user,
        accessToken: result.accessToken
      });
    } catch (err) {
      next(err);
    }
  }

  async guestLogin(req, res, next) {
    try {
      const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'] || 'Browser';

      const result = await authService.guestLogin({ ip, userAgent });

      setRefreshCookie(res, result.refreshToken);

      sendSuccess(res, 200, 'Guest session initiated', {
        user: result.user,
        accessToken: result.accessToken
      });
    } catch (err) {
      next(err);
    }
  }

  async googleLogin(req, res, next) {
    try {
      const { credential, googleUser } = req.body;
      const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'] || 'Browser';

      const result = await authService.googleLogin({ credential, googleUser, ip, userAgent });

      setRefreshCookie(res, result.refreshToken);

      sendSuccess(res, 200, 'Google Authentication successful', {
        user: result.user,
        accessToken: result.accessToken
      });
    } catch (err) {
      next(err);
    }
  }

  async refresh(req, res, next) {
    try {
      const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
      const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'] || 'Browser';

      const result = await authService.refresh({ refreshToken, ip, userAgent });

      setRefreshCookie(res, result.refreshToken);

      sendSuccess(res, 200, 'Access token refreshed successfully', {
        user: result.user,
        accessToken: result.accessToken
      });
    } catch (err) {
      clearRefreshCookie(res);
      next(err);
    }
  }

  async logout(req, res, next) {
    try {
      const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
      await authService.logout({ refreshToken });
      clearRefreshCookie(res);
      sendSuccess(res, 200, 'Logged out successfully');
    } catch (err) {
      clearRefreshCookie(res);
      next(err);
    }
  }

  async logoutAll(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      await authService.logoutAll({ userId });
      clearRefreshCookie(res);
      sendSuccess(res, 200, 'Logged out from all devices successfully');
    } catch (err) {
      clearRefreshCookie(res);
      next(err);
    }
  }

  async verifyEmail(req, res, next) {
    try {
      const { token } = req.body;
      const result = await authService.verifyEmail({ token });
      sendSuccess(res, 200, result.message, result);
    } catch (err) {
      next(err);
    }
  }

  async resendVerification(req, res, next) {
    try {
      const { email } = req.body;
      sendSuccess(res, 200, 'Verification instructions sent to email', { email });
    } catch (err) {
      next(err);
    }
  }

  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      const result = await authService.forgotPassword({ email });
      sendSuccess(res, 200, result.message, result);
    } catch (err) {
      next(err);
    }
  }

  async resetPassword(req, res, next) {
    try {
      const { token, newPassword } = req.body;
      const result = await authService.resetPassword({ token, newPassword });
      sendSuccess(res, 200, result.message);
    } catch (err) {
      next(err);
    }
  }

  async changePassword(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      const { oldPassword, newPassword } = req.body;
      const result = await authService.changePassword({ userId, oldPassword, newPassword });
      sendSuccess(res, 200, 'Password changed successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async getCurrentUser(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      const user = await authService.getCurrentUser(userId);
      sendSuccess(res, 200, 'Current user profile retrieved', { user });
    } catch (err) {
      next(err);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      const { name, avatar } = req.body;
      const authRepository = require('../repositories/AuthRepository');
      const updatedUser = await authRepository.updateUser(userId, { name, avatar });
      sendSuccess(res, 200, 'Profile updated successfully', { user: authService._sanitizeUser(updatedUser) });
    } catch (err) {
      next(err);
    }
  }

  async upgradeGuest(req, res, next) {
    try {
      const guestUserId = req.user.id || req.user._id;
      const { name, username, email, password } = req.body;
      const result = await authService.upgradeGuest({ guestUserId, name, username, email, password });
      sendSuccess(res, 200, result.message, result);
    } catch (err) {
      next(err);
    }
  }

  async getSessions(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      const sessions = await authService.getUserSessions(userId);
      sendSuccess(res, 200, 'Active sessions retrieved', { sessions });
    } catch (err) {
      next(err);
    }
  }

  async revokeSession(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      const { sessionId } = req.params;
      await authService.deleteSession({ userId, sessionId });
      sendSuccess(res, 200, 'Session revoked successfully');
    } catch (err) {
      next(err);
    }
  }

  async deleteAccount(req, res, next) {
    try {
      const userId = req.user.id || req.user._id;
      const authRepository = require('../repositories/AuthRepository');
      await authRepository.updateUser(userId, { status: 'deactivated' });
      await authService.logoutAll({ userId });
      clearRefreshCookie(res);
      sendSuccess(res, 200, 'Account deactivated successfully');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
