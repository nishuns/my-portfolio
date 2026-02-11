import mongoose from 'mongoose';
import { PortfolioConfig } from '../server/db/models/PortfolioConfig';
import { portfolioConfig } from '../client/src/portfolio-config';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

async function migrateConfig() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if config already exists
    const existingConfig = await PortfolioConfig.findOne();
    if (existingConfig) {
      console.log('Configuration already exists in database.');
      console.log('Would you like to update it? (Delete manually if needed)');
      process.exit(0);
    }

    // Create new config from portfolio-config.ts
    const newConfig = new PortfolioConfig(portfolioConfig);
    await newConfig.save();

    console.log('✓ Configuration migrated successfully to MongoDB!');
    console.log('You can now access the admin panel at /admin/login');

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrateConfig();
