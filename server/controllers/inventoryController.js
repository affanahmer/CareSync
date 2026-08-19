import Medicine from '../models/Medicine.js';
import { sendNotification } from '../utils/sendNotification.js';

export const getInventory = async (req, res, next) => {
  try {
    const keyword = req.query.keyword
      ? {
          $or: [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { genericName: { $regex: req.query.keyword, $options: 'i' } },
          ],
        }
      : {};

    const categoryFilter = req.query.category ? { category: req.query.category } : {};
    
    const medicines = await Medicine.find({ ...keyword, ...categoryFilter }).sort({ name: 1 });
    res.json(medicines);
  } catch (error) {
    next(error);
  }
};

export const addMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.create(req.body);
    res.status(201).json(medicine);
  } catch (error) {
    next(error);
  }
};

export const updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    // Check low stock
    if (medicine.quantityInStock <= medicine.reorderLevel) {
      // In a real app, find pharmacist users to send alert
      // For now, just a generic alert
      await sendNotification({
        userId: req.user._id, // notify the updater for now
        type: 'system',
        message: `Low stock alert: ${medicine.name} is down to ${medicine.quantityInStock} units.`,
        sendEmailAlert: false
      });
    }

    res.json(medicine);
  } catch (error) {
    next(error);
  }
};

export const deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    res.json({ message: 'Medicine removed' });
  } catch (error) {
    next(error);
  }
};
