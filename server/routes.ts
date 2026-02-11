import type { Express } from "express";
import { createServer, type Server } from "http";
import { loginAdmin, logoutAdmin, checkAuth, isAuthenticated } from "./middleware/auth";
import session from "express-session";
import dotenv from "dotenv";

// Import route modules
import settingsRoutes from "./routes/settings";
import experienceRoutes from "./routes/experience";
import skillsRoutes from "./routes/skills";
import projectsRoutes from "./routes/projects";
import achievementsRoutes from "./routes/achievements";
import blogsRoutes from "./routes/blogs";

dotenv.config();

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup session
  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'your-secret-key',
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 24, // 24 hours
      },
    })
  );

  // Auth routes
  app.post("/api/admin/login", loginAdmin);
  app.post("/api/admin/logout", logoutAdmin);
  app.get("/api/admin/check", checkAuth);

  // API routes
  app.use("/api/settings", settingsRoutes);
  app.use("/api/experience", experienceRoutes);
  app.use("/api/skills", skillsRoutes);
  app.use("/api/projects", projectsRoutes);
  app.use("/api/achievements", achievementsRoutes);
  app.use("/api/blogs", blogsRoutes);

  // Blog markdown endpoints
  // Get all blog metadata
  app.get("/api/markdown/blogs", async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      const blogs = await jsonStorage.getAllBlogMetadata();
      res.json(blogs);
    } catch (error) {
      res.status(500).json({ message: "Error fetching blogs" });
    }
  });

  // Get single blog by slug
  app.get("/api/markdown/blogs/:slug", async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      const blog = await jsonStorage.getBlogMarkdown(req.params.slug);

      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }

      res.json(blog);
    } catch (error) {
      res.status(500).json({ message: "Error fetching blog" });
    }
  });

  // Create new blog (protected)
  app.post("/api/markdown/blogs", isAuthenticated, async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      const { slug, ...blogData } = req.body;

      await jsonStorage.saveBlogMarkdown(slug, blogData);
      res.status(201).json({ message: "Blog created successfully", slug });
    } catch (error) {
      res.status(500).json({ message: "Error creating blog" });
    }
  });

  // Update blog (protected)
  app.put("/api/markdown/blogs/:slug", isAuthenticated, async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      await jsonStorage.saveBlogMarkdown(req.params.slug, req.body);
      res.json({ message: "Blog updated successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error updating blog" });
    }
  });

  // Delete blog (protected)
  app.delete("/api/markdown/blogs/:slug", isAuthenticated, async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      await jsonStorage.deleteBlog(req.params.slug);
      res.json({ message: "Blog deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting blog" });
    }
  });

  // Combined portfolio config endpoint (for backward compatibility and frontend)
  app.get("/api/portfolio/config", async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      const config = await jsonStorage.getConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Error fetching config" });
    }
  });

  app.put("/api/portfolio/config", async (req, res) => {
    try {
      const { jsonStorage } = await import("./json-storage");
      const config = await jsonStorage.saveConfig(req.body);
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Error saving config" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
