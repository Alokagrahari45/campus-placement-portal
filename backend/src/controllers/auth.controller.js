const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const RecruiterProfile = require('../models/RecruiterProfile');
const Company = require('../models/Company');
const { generateTokens, blacklistToken, isTokenBlacklisted } = require('../services/auth.service');
const { log } = require('../services/audit.service');
const { registerSchema, loginSchema, refreshSchema } = require('../validators/auth.validator');
const { sendSuccess, sendError } = require('../utils/response');
const { verifyRefreshToken, generateAccessToken } = require('../utils/jwt');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const { name, email, password, role, registrationNumber, companyName, designation } = parsed.data;

  // Check email uniqueness
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return sendError(res, 'Email is already registered.', 409);
  }

  // Create user
  const user = await User.create({ name, email, password, role: role || 'student' });

  // Create role-specific profile
  if (user.role === 'student') {
    if (!registrationNumber) {
      await User.findByIdAndDelete(user._id);
      return sendError(res, 'Registration number is required for students.', 400);
    }
    const existingReg = await StudentProfile.findOne({ registrationNumber });
    if (existingReg) {
      await User.findByIdAndDelete(user._id);
      return sendError(res, 'Registration number already in use.', 409);
    }
    await StudentProfile.create({ user: user._id, registrationNumber });
  } else if (user.role === 'recruiter') {
    let companyDoc = null;
    if (companyName) {
      companyDoc = await Company.findOne({ name: companyName });
      if (!companyDoc) {
        companyDoc = await Company.create({ name: companyName, createdBy: user._id });
      }
    }
    await RecruiterProfile.create({
      user: user._id,
      company: companyDoc ? companyDoc._id : undefined,
      designation: designation || undefined,
    });
  }

  const { accessToken, refreshToken } = generateTokens(user);

  await log(user._id, 'USER_REGISTER', 'User', user._id, { email, role: user.role }, req);

  res.cookie('token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7d
  });

  return sendSuccess(
    res,
    {
      data: {
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
        accessToken,
        refreshToken,
      },
    },
    'Registration successful',
    201
  );
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return sendError(res, 'Invalid email or password.', 401);
  }

  if (!user.isActive) {
    return sendError(res, 'Your account has been deactivated.', 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return sendError(res, 'Invalid email or password.', 401);
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  const { accessToken, refreshToken } = generateTokens(user);

  await log(user._id, 'USER_LOGIN', 'User', user._id, { email }, req);

  res.cookie('token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return sendSuccess(res, {
    data: {
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      accessToken,
      refreshToken,
    },
  }, 'Login successful');
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res) => {
  const token =
    req.headers.authorization?.split(' ')[1] || req.cookies?.token;

  if (token) {
    blacklistToken(token);
  }

  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  return sendSuccess(res, {}, 'Logged out successfully');
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id);

  let profile = null;
  if (user.role === 'student') {
    profile = await StudentProfile.findOne({ user: user._id }).populate('department');
  } else if (user.role === 'recruiter') {
    profile = await RecruiterProfile.findOne({ user: user._id }).populate('company');
  }

  return sendSuccess(res, {
    data: { user, profile },
  }, 'Current user retrieved');
};

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public
const refresh = async (req, res) => {
  const parsed = refreshSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 'Refresh token is required', 400);
  }

  const { refreshToken } = parsed.data;

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);

    if (!user || !user.isActive) {
      return sendError(res, 'Invalid refresh token.', 401);
    }

    const accessToken = generateAccessToken(user._id);

    res.cookie('token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return sendSuccess(res, { data: { accessToken } }, 'Token refreshed');
  } catch (err) {
    return sendError(res, 'Invalid or expired refresh token.', 401);
  }
};

module.exports = { register, login, logout, getMe, refresh };
