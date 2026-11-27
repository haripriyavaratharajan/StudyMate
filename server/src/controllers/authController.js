import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'studymate_super_secret_jwt_key_2026',
    { expiresIn: '30d' }
  );
};

export const register = async (req, res) => {
  try {
    const { name, email, password, institution, department, degree, semester } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide name, email, and password.' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, error: 'User with this email already exists.' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'student',
    });

    const profile = await StudentProfile.create({
      user: user._id,
      institution: institution || 'College / University',
      department: department || 'Computer Science & Engineering',
      degree: degree || 'B.Tech / B.E.',
      semester: semester || 'Semester 5',
    });

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide email and password.' });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    let profile = await StudentProfile.findOne({ user: user._id });
    if (!profile) {
      profile = await StudentProfile.create({
        user: user._id,
        institution: 'University College of Engineering',
        department: 'Computer Science & Engineering',
        degree: 'B.Tech',
        semester: 'Semester 5',
      });
    }

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    let profile = await StudentProfile.findOne({ user: req.user._id });

    if (!profile) {
      profile = await StudentProfile.create({
        user: req.user._id,
        institution: 'University College of Engineering',
        department: 'Computer Science & Engineering',
        degree: 'B.Tech',
        semester: 'Semester 5',
      });
    }

    res.json({
      success: true,
      data: {
        user,
        profile,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { institution, department, degree, academicYear, semester, learningPreferences } = req.body;

    let profile = await StudentProfile.findOne({ user: req.user._id });
    if (!profile) {
      profile = new StudentProfile({ user: req.user._id });
    }

    if (institution) profile.institution = institution;
    if (department) profile.department = department;
    if (degree) profile.degree = degree;
    if (academicYear) profile.academicYear = academicYear;
    if (semester) profile.semester = semester;
    if (learningPreferences) profile.learningPreferences = { ...profile.learningPreferences, ...learningPreferences };

    await profile.save();

    res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
