# Admin Panel Setup Guide

## Overview
Your portfolio now has an admin panel where you can manage all content through a web interface backed by MongoDB.

## Prerequisites
- MongoDB installed and running locally, or a MongoDB connection string

## Setup Instructions

### 1. Environment Variables
The `.env` file has been created with the following variables:

```env
PORT=8080
ADMIN_PASSWORD=admin123
MONGODB_URI=mongodb://localhost:27017/portfolio
SESSION_SECRET=your-secret-key-change-this
```

**Important:** Change these values, especially:
- `ADMIN_PASSWORD`: Set a strong password for admin access
- `SESSION_SECRET`: Use a random string for session security
- `MONGODB_URI`: Update if using a remote MongoDB instance

### 2. Start MongoDB
If using local MongoDB, start it:
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Or run directly
mongod
```

### 3. Migrate Existing Config to MongoDB
Run the migration script to copy your current portfolio configuration to MongoDB:
```bash
npm run migrate:config
```

This only needs to be run once. It will copy all data from `client/src/portfolio-config.ts` to MongoDB.

### 4. Start the Application
```bash
npm run dev
```

## Accessing the Admin Panel

1. Navigate to: `http://localhost:8080/admin/login`
2. Enter the password from your `.env` file (default: `admin123`)
3. You'll be redirected to the admin dashboard

## Admin Dashboard Features

The dashboard has tabs for managing:

- **Personal Info**: Name, title, bio, contact details, etc.
- **Experience**: Work history and responsibilities
- **Skills**: Skills organized by category
- **Projects**: Project portfolio with descriptions and links
- **Achievements**: Awards and recognitions
- **Blogs**: Blog posts and articles

## How It Works

1. **Frontend**: Your portfolio automatically fetches configuration from the API
2. **Fallback**: If the API fails, it uses the static config from `portfolio-config.ts`
3. **Admin Panel**: Protected by password authentication via sessions
4. **Database**: MongoDB stores all portfolio content

## API Endpoints

- `GET /api/portfolio/config` - Fetch current configuration (public)
- `PUT /api/portfolio/config` - Update configuration (requires auth)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/check` - Check authentication status

## Security Notes

1. **Change the default password** in `.env`
2. **Use HTTPS** in production
3. **Set strong SESSION_SECRET** for session security
4. The admin panel is session-based and requires login

## Production Deployment

For production:
1. Use a cloud MongoDB service (MongoDB Atlas, etc.)
2. Set `NODE_ENV=production`
3. Update `MONGODB_URI` to your production database
4. Use strong passwords and secrets
5. Enable `secure` cookies (automatically done when `NODE_ENV=production`)

## Troubleshooting

**Can't connect to MongoDB:**
- Ensure MongoDB is running: `mongod --version`
- Check the connection string in `.env`

**Login not working:**
- Check that `ADMIN_PASSWORD` is set in `.env`
- Clear browser cookies and try again

**Config not updating:**
- Check browser console for errors
- Verify you're logged in (check `/api/admin/check`)
- Ensure MongoDB is accessible

## Support

For issues or questions, check the application logs or MongoDB logs for error details.
