import mongoose from 'mongoose';
import { Settings } from '../server/db/models/Settings';
import { Experience } from '../server/db/models/Experience';
import { Skill } from '../server/db/models/Skill';
import { Project } from '../server/db/models/Project';
import { Achievement } from '../server/db/models/Achievement';
import { Blog } from '../server/db/models/Blog';
import { portfolioConfig } from '../client/src/portfolio-config';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

async function migrateConfig() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if settings already exist
    const existingSettings = await Settings.findOne();
    if (existingSettings) {
      console.log('⚠️  Configuration already exists in database.');
      console.log('Updating existing configuration...');

      // Clear existing data
      await Promise.all([
        Experience.deleteMany({}),
        Skill.deleteMany({}),
        Project.deleteMany({}),
        Achievement.deleteMany({}),
        Blog.deleteMany({}),
      ]);
      console.log('✓ Cleared existing data');
    }

    // Create or update settings
    if (existingSettings) {
      Object.assign(existingSettings, {
        personal: portfolioConfig.personal,
        social: portfolioConfig.social,
        sections: portfolioConfig.sections,
      });
      await existingSettings.save();
    } else {
      const settings = new Settings({
        personal: portfolioConfig.personal,
        social: portfolioConfig.social,
        sections: portfolioConfig.sections,
      });
      await settings.save();
    }
    console.log('✓ Settings migrated');

    // Create experiences
    for (let i = 0; i < portfolioConfig.experience.length; i++) {
      const exp = portfolioConfig.experience[i];
      await Experience.create({
        title: exp.title,
        company: exp.company,
        period: exp.period,
        responsibilities: exp.responsibilities,
        order: i,
      });
    }
    console.log(`✓ ${portfolioConfig.experience.length} experiences migrated`);

    // Create skills
    for (let i = 0; i < portfolioConfig.skills.length; i++) {
      const skill = portfolioConfig.skills[i];
      await Skill.create({
        category: skill.category,
        icon: skill.icon,
        skills: skill.skills,
        order: i,
      });
    }
    console.log(`✓ ${portfolioConfig.skills.length} skill categories migrated`);

    // Create projects
    for (let i = 0; i < portfolioConfig.projects.length; i++) {
      const project = portfolioConfig.projects[i];
      await Project.create({
        title: project.title,
        description: project.description,
        technologies: project.technologies,
        demoUrl: project.demoUrl,
        codeUrl: project.codeUrl,
        order: i,
        featured: false,
      });
    }
    console.log(`✓ ${portfolioConfig.projects.length} projects migrated`);

    // Create achievements
    for (let i = 0; i < portfolioConfig.achievements.length; i++) {
      const achievement = portfolioConfig.achievements[i];
      await Achievement.create({
        title: achievement.title,
        description: achievement.description,
        year: achievement.year,
        order: i,
      });
    }
    console.log(`✓ ${portfolioConfig.achievements.length} achievements migrated`);

    // Create blogs
    for (let i = 0; i < portfolioConfig.blogs.length; i++) {
      const blog = portfolioConfig.blogs[i];
      await Blog.create({
        title: blog.title,
        description: blog.description,
        date: blog.date,
        url: blog.url,
        order: i,
        published: true,
      });
    }
    console.log(`✓ ${portfolioConfig.blogs.length} blogs migrated`);

    console.log('\n✅ Configuration migrated successfully to MongoDB!');
    console.log('You can now access the admin panel at /admin/login');
    console.log('Default password: admin123 (change this in .env)\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrateConfig();
