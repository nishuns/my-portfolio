# API Documentation

## Base URL
`http://localhost:8080/api`

## Authentication
Protected endpoints require admin authentication via session cookies. Login first at `/api/admin/login`.

---

## Authentication Endpoints

### POST `/api/admin/login`
Login as admin.

**Request Body:**
```json
{
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Login successful"
}
```

### POST `/api/admin/logout`
Logout from admin session.

**Response:**
```json
{
  "message": "Logout successful"
}
```

### GET `/api/admin/check`
Check authentication status.

**Response:**
```json
{
  "isAuthenticated": true
}
```

---

## Settings Endpoints

### GET `/api/settings`
Get portfolio settings (personal info, social links, sections).

**Response:**
```json
{
  "_id": "...",
  "personal": {
    "name": "John Doe",
    "title": "Full Stack Developer",
    "tagline": "Building amazing things.",
    "bio": "...",
    "email": "john@example.com",
    "phone": "+1234567890",
    "location": "San Francisco, CA",
    "experience": "5+ years",
    "specialization": "Web Development",
    "detailedBio": "...",
    "professionalFocus": "..."
  },
  "social": {
    "github": "https://github.com/...",
    "linkedin": "https://linkedin.com/in/...",
    "email": "mailto:john@example.com",
    "portfolio": "https://..."
  },
  "sections": [...]
}
```

### PUT `/api/settings` 🔒
Update settings (requires authentication).

**Request Body:** Same as GET response structure.

---

## Experience Endpoints

### GET `/api/experience`
Get all work experiences.

**Response:**
```json
[
  {
    "_id": "...",
    "title": "Senior Developer",
    "company": "Tech Corp",
    "period": "2020 - Present",
    "responsibilities": [
      "Led team of 5 developers",
      "Built scalable applications"
    ],
    "order": 0,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### GET `/api/experience/:id`
Get single experience by ID.

### POST `/api/experience` 🔒
Create new experience (requires authentication).

**Request Body:**
```json
{
  "title": "Senior Developer",
  "company": "Tech Corp",
  "period": "2020 - Present",
  "responsibilities": ["...", "..."],
  "order": 0
}
```

### PUT `/api/experience/:id` 🔒
Update experience (requires authentication).

### DELETE `/api/experience/:id` 🔒
Delete experience (requires authentication).

---

## Skills Endpoints

### GET `/api/skills`
Get all skill categories.

**Response:**
```json
[
  {
    "_id": "...",
    "category": "Frontend",
    "icon": "Code",
    "skills": ["React", "Vue", "Angular"],
    "order": 0,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### GET `/api/skills/:id`
Get single skill category by ID.

### POST `/api/skills` 🔒
Create new skill category (requires authentication).

**Request Body:**
```json
{
  "category": "Frontend",
  "icon": "Code",
  "skills": ["React", "Vue", "Angular"],
  "order": 0
}
```

### PUT `/api/skills/:id` 🔒
Update skill category (requires authentication).

### DELETE `/api/skills/:id` 🔒
Delete skill category (requires authentication).

---

## Projects Endpoints

### GET `/api/projects`
Get all projects.

**Response:**
```json
[
  {
    "_id": "...",
    "title": "E-commerce Platform",
    "description": "Full-stack e-commerce solution",
    "technologies": ["React", "Node.js", "MongoDB"],
    "demoUrl": "https://demo.example.com",
    "codeUrl": "https://github.com/...",
    "order": 0,
    "featured": false,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### GET `/api/projects/:id`
Get single project by ID.

### POST `/api/projects` 🔒
Create new project (requires authentication).

**Request Body:**
```json
{
  "title": "E-commerce Platform",
  "description": "Full-stack e-commerce solution",
  "technologies": ["React", "Node.js", "MongoDB"],
  "demoUrl": "https://demo.example.com",
  "codeUrl": "https://github.com/...",
  "order": 0,
  "featured": false
}
```

### PUT `/api/projects/:id` 🔒
Update project (requires authentication).

### DELETE `/api/projects/:id` 🔒
Delete project (requires authentication).

---

## Achievements Endpoints

### GET `/api/achievements`
Get all achievements.

**Response:**
```json
[
  {
    "_id": "...",
    "title": "Best Developer Award",
    "description": "Recognized for outstanding contribution",
    "year": "2023",
    "order": 0,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### GET `/api/achievements/:id`
Get single achievement by ID.

### POST `/api/achievements` 🔒
Create new achievement (requires authentication).

**Request Body:**
```json
{
  "title": "Best Developer Award",
  "description": "Recognized for outstanding contribution",
  "year": "2023",
  "order": 0
}
```

### PUT `/api/achievements/:id` 🔒
Update achievement (requires authentication).

### DELETE `/api/achievements/:id` 🔒
Delete achievement (requires authentication).

---

## Blogs Endpoints

### GET `/api/blogs`
Get all blog posts.

**Response:**
```json
[
  {
    "_id": "...",
    "title": "Introduction to React Hooks",
    "description": "Learn about React Hooks and how to use them",
    "date": "2024-01-15",
    "url": "https://blog.example.com/react-hooks",
    "order": 0,
    "published": true,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### GET `/api/blogs/:id`
Get single blog post by ID.

### POST `/api/blogs` 🔒
Create new blog post (requires authentication).

**Request Body:**
```json
{
  "title": "Introduction to React Hooks",
  "description": "Learn about React Hooks and how to use them",
  "date": "2024-01-15",
  "url": "https://blog.example.com/react-hooks",
  "order": 0,
  "published": true
}
```

### PUT `/api/blogs/:id` 🔒
Update blog post (requires authentication).

### DELETE `/api/blogs/:id` 🔒
Delete blog post (requires authentication).

---

## Portfolio Config Endpoint (Combined)

### GET `/api/portfolio/config`
Get complete portfolio configuration (combines all data).

**Response:**
```json
{
  "personal": {...},
  "social": {...},
  "sections": [...],
  "experience": [...],
  "skills": [...],
  "projects": [...],
  "achievements": [...],
  "blogs": [...]
}
```

This endpoint aggregates data from all collections and returns it in a single response. Used by the frontend.

---

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `401 Unauthorized` - Authentication required
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:8080/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"admin123"}' \
  -c cookies.txt
```

### Create Experience (requires login)
```bash
curl -X POST http://localhost:8080/api/experience \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "title": "Software Engineer",
    "company": "Acme Corp",
    "period": "2023 - Present",
    "responsibilities": ["Develop features", "Code reviews"],
    "order": 0
  }'
```

### Get All Experiences
```bash
curl http://localhost:8080/api/experience
```

### Update Experience
```bash
curl -X PUT http://localhost:8080/api/experience/:id \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "title": "Senior Software Engineer",
    "company": "Acme Corp",
    "period": "2023 - Present",
    "responsibilities": ["Lead projects", "Mentor juniors"],
    "order": 0
  }'
```

### Delete Experience
```bash
curl -X DELETE http://localhost:8080/api/experience/:id \
  -b cookies.txt
```
