import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import crypto from 'crypto';

// Only Super Admin can create staff
export const createStaff = async (req, res, next) => {
  try {
    const { fullName, email, phone, role, department } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Auto-generate temp password
    const tempPassword = crypto.randomBytes(6).toString('hex');

    const user = await User.create({
      fullName,
      email,
      phone,
      password: tempPassword,
      role,
      department,
      mustChangePassword: true,
      createdBy: req.user._id
    });

    // In a real app, send email with nodemailer here
    console.log(`[EMAIL MOCK] Sent to ${email}. Temp Password: ${tempPassword}`);

    res.status(201).json({
      success: true,
      message: 'Staff account created successfully. Credentials emailed.',
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getStaff = async (req, res, next) => {
  try {
    const filter = { role: { $ne: 'patient' } };
    
    // Add simple query filtering if needed
    if (req.query.role) filter.role = req.query.role;
    if (req.query.department) filter.department = req.query.department;
    if (req.query.search) {
      filter.$or = [
        { fullName: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    const staff = await User.find(filter).select('-password');
    res.json(staff);
  } catch (error) {
    next(error);
  }
};

export const updateStaff = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('Staff not found');
    }

    user.role = req.body.role || user.role;
    user.department = req.body.department || user.department;
    if (req.body.isActive !== undefined) {
      user.isActive = req.body.isActive;
    }

    await user.save();
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const softDeleteStaff = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('Staff not found');
    }

    user.isActive = false;
    await user.save();

    res.json({ message: 'Staff deactivated successfully' });
  } catch (error) {
    next(error);
  }
};
