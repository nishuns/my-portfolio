import { Router } from 'express';
import { Settings } from '../db/models/Settings';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

// Get settings
router.get('/', async (req, res) => {
  try {
    const settings = await Settings.findOne().sort({ updatedAt: -1 });
    if (!settings) {
      return res.status(404).json({ message: 'Settings not found' });
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching settings' });
  }
});

// Update settings (protected)
router.put('/', isAuthenticated, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Error updating settings' });
  }
});

export default router;
