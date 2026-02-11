import { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';

dotenv.config();

declare module 'express-session' {
  interface SessionData {
    isAdmin: boolean;
  }
}

export const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  if (req.session.isAdmin) {
    return next();
  }
  res.status(401).json({ message: 'Unauthorized' });
};

export const loginAdmin = (req: Request, res: Response) => {
  const { password } = req.body;

  if (password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    res.json({ message: 'Login successful' });
  } else {
    res.status(401).json({ message: 'Invalid password' });
  }
};

export const logoutAdmin = (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.json({ message: 'Logout successful' });
  });
};

export const checkAuth = (req: Request, res: Response) => {
  res.json({ isAuthenticated: !!req.session.isAdmin });
};
