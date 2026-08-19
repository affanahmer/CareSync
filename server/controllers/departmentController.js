import Department from '../models/Department.js';
import User from '../models/User.js';

export const createDepartment = async (req, res, next) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json(department);
  } catch (error) {
    next(error);
  }
};

export const getDepartments = async (req, res, next) => {
  try {
    const departments = await Department.find({}).populate('headOfDepartment', 'name email');
    res.json(departments);
  } catch (error) {
    next(error);
  }
};

export const getStaff = async (req, res, next) => {
  try {
    // Return all users who are staff
    const staff = await User.find({ role: { $ne: 'patient' } }).select('-password');
    res.json(staff);
  } catch (error) {
    next(error);
  }
};
