const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id || user.username,
      username: user.username,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      picture: user.picture,
      authProvider: user.authProvider || 'local',
      isGuest: !!user.isGuest
    },
    process.env.JWT_SECRET || 'dsa_roadmap_super_secret_jwt_key_2026',
    { expiresIn: '30d' }
  );
};

// In-memory fallback users database if MongoDB isn't running
const mockUsers = {
  'alex_sde': { _id: '1', name: 'Alex - SDE Aspirant', username: 'alex_sde', email: 'alex@gmail.com', password: 'password123', avatar: '👨‍💻' },
  'demo_user': { _id: '2', name: 'Demo Solver', username: 'demo_user', email: 'demo@gmail.com', password: 'password123', avatar: '🚀' }
};

// @route POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, username, email, password } = req.body;
  const cleanUsername = (username || '').trim().toLowerCase();
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!cleanUsername || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const userExists = await User.findOne({
      $or: [{ username: cleanUsername }, ...(cleanEmail ? [{ email: cleanEmail }] : [])]
    });

    if (userExists) {
      if (userExists.email === cleanEmail && cleanEmail) {
        return res.status(400).json({ message: 'Email is already registered. Please login.' });
      }
      return res.status(400).json({ message: 'Username already exists. Please choose another.' });
    }

    const user = await User.create({
      name: name || cleanUsername,
      username: cleanUsername,
      email: cleanEmail,
      password,
      avatar: '👨‍💻',
      authProvider: 'local'
    });

    const token = generateToken(user);
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        authProvider: 'local',
        isGuest: false
      }
    });
  } catch (err) {
    // Fallback in-memory registration if MongoDB server is offline
    mockUsers[cleanUsername] = {
      _id: String(Date.now()),
      name: name || cleanUsername,
      username: cleanUsername,
      email: cleanEmail,
      password,
      avatar: '⭐',
      authProvider: 'local'
    };
    const mockUser = mockUsers[cleanUsername];
    const token = generateToken(mockUser);
    res.status(201).json({
      token,
      user: {
        id: mockUser._id,
        name: mockUser.name,
        username: mockUser.username,
        email: mockUser.email,
        avatar: mockUser.avatar,
        authProvider: 'local',
        isGuest: false
      }
    });
  }
});

// @route POST /api/auth/google
router.post('/google', async (req, res) => {
  const { credential, googleUser } = req.body;

  let email, name, picture, googleId;

  try {
    if (credential) {
      // Decode or verify Google JWT Token
      try {
        if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_ID !== 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
          const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
          });
          const payload = ticket.getPayload();
          email = payload.email;
          name = payload.name;
          picture = payload.picture;
          googleId = payload.sub;
        } else {
          // Decode standard JWT payload
          const base64Url = credential.split('.')[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
          const decoded = JSON.parse(jsonPayload);
          email = decoded.email;
          name = decoded.name;
          picture = decoded.picture;
          googleId = decoded.sub;
        }
      } catch (tokenErr) {
        if (googleUser && googleUser.email) {
          email = googleUser.email;
          name = googleUser.name || 'Google User';
          picture = googleUser.picture || '';
          googleId = googleUser.googleId || `google_${Date.now()}`;
        } else {
          return res.status(400).json({ message: 'Invalid Google Credential Token' });
        }
      }
    } else if (googleUser && googleUser.email) {
      email = googleUser.email;
      name = googleUser.name || 'Google User';
      picture = googleUser.picture || '';
      googleId = googleUser.googleId || `google_${Date.now()}`;
    } else {
      return res.status(400).json({ message: 'Google authentication data missing' });
    }

    const cleanEmail = email.toLowerCase().trim();

    try {
      let user = await User.findOne({ $or: [{ email: cleanEmail }, { googleId }] });

      if (!user) {
        const baseUsername = cleanEmail.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '_');
        let username = baseUsername;
        let counter = 1;
        while (await User.findOne({ username })) {
          username = `${baseUsername}_${counter++}`;
        }

        user = await User.create({
          name: name || baseUsername,
          username,
          email: cleanEmail,
          googleId: googleId || `google_${Date.now()}`,
          picture: picture || '',
          avatar: '🌐',
          authProvider: 'google'
        });
      } else {
        if (!user.googleId) {
          user.googleId = googleId;
          user.authProvider = 'google';
        }
        if (picture && !user.picture) {
          user.picture = picture;
        }
        await user.save();
      }

      const token = generateToken(user);
      return res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          username: user.username,
          email: user.email,
          picture: user.picture,
          avatar: user.avatar || '🌐',
          authProvider: 'google',
          isGuest: false
        }
      });
    } catch (dbErr) {
      // Fallback in-memory Google user logic if MongoDB is offline
      const mockKey = cleanEmail;
      mockUsers[mockKey] = {
        _id: String(Date.now()),
        name: name || 'Google Dev',
        username: cleanEmail.split('@')[0],
        email: cleanEmail,
        picture: picture || '',
        avatar: '🌐',
        authProvider: 'google'
      };
      const mockUser = mockUsers[mockKey];
      const token = generateToken(mockUser);
      return res.json({
        token,
        user: {
          id: mockUser._id,
          name: mockUser.name,
          username: mockUser.username,
          email: mockUser.email,
          picture: mockUser.picture,
          avatar: mockUser.avatar,
          authProvider: 'google',
          isGuest: false
        }
      });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Google Auth Server Error: ' + err.message });
  }
});

// @route POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const cleanInput = (username || '').trim().toLowerCase();

  try {
    const user = await User.findOne({
      $or: [{ username: cleanInput }, { email: cleanInput }]
    });

    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user);
      return res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          username: user.username,
          email: user.email,
          picture: user.picture,
          avatar: user.avatar,
          authProvider: user.authProvider || 'local',
          isGuest: false
        }
      });
    }
  } catch (err) {
    // Check fallback
  }

  const mock = mockUsers[cleanInput];
  if (mock && mock.password === password) {
    const token = generateToken(mock);
    return res.json({
      token,
      user: {
        id: mock._id,
        name: mock.name,
        username: mock.username,
        email: mock.email,
        avatar: mock.avatar,
        authProvider: 'local',
        isGuest: false
      }
    });
  }

  return res.status(401).json({ message: 'Invalid username/email or password' });
});

// @route POST /api/auth/guest
router.post('/guest', async (req, res) => {
  const guestUsername = `guest_${Math.floor(1000 + Math.random() * 9000)}`;
  const guestUser = { _id: String(Date.now()), name: 'Guest Explorer', username: guestUsername, avatar: '🥷', isGuest: true };
  const token = generateToken(guestUser);
  res.json({ token, user: guestUser });
});

// @route GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
