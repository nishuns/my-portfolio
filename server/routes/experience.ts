import { Router } from 'express';
import { isAuthenticated } from '../middleware/auth';
import { jsonStorage } from '../json-storage';

const router = Router();

// Get all experiences
router.get('/', async (req, res) => {
  try {
    const config = await jsonStorage.getConfig();
    res.json(config.experience);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching experiences' });
  }
});

// Create/Update/Delete are now handled via the unified /api/portfolio/config endpoint
// in AdminDashboard, but we'll provide basic individual support if needed.
// For now, let's just make GET reliable.

export default router;
