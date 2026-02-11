import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save } from "lucide-react";

export default function AdminDashboardNew() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  // Settings state
  const [settings, setSettings] = useState<any>(null);

  // Content states
  const [experiences, setExperiences] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);

  useEffect(() => {
    checkAuth();
    fetchAllData();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/admin/check");
      const data = await response.json();
      if (!data.isAuthenticated) {
        setLocation("/admin/login");
      }
    } catch (err) {
      setLocation("/admin/login");
    }
  };

  const fetchAllData = async () => {
    try {
      const [settingsRes, expRes, skillsRes, projectsRes, achievementsRes, blogsRes] = await Promise.all([
        fetch("/api/settings"),
        fetch("/api/experience"),
        fetch("/api/skills"),
        fetch("/api/projects"),
        fetch("/api/achievements"),
        fetch("/api/blogs"),
      ]);

      if (settingsRes.ok) setSettings(await settingsRes.json());
      if (expRes.ok) setExperiences(await expRes.json());
      if (skillsRes.ok) setSkills(await skillsRes.json());
      if (projectsRes.ok) setProjects(await projectsRes.json());
      if (achievementsRes.ok) setAchievements(await achievementsRes.json());
      if (blogsRes.ok) setBlogs(await blogsRes.json());
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to fetch data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (response.ok) {
        toast({ title: "Success", description: "Settings saved successfully" });
      } else {
        throw new Error("Failed to save");
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to save settings", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleAddExperience = async () => {
    const newExp = {
      title: "New Position",
      company: "Company Name",
      period: "2024 - Present",
      responsibilities: ["Responsibility 1", "Responsibility 2"],
      order: experiences.length,
    };

    try {
      const response = await fetch("/api/experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newExp),
      });

      if (response.ok) {
        const created = await response.json();
        setExperiences([...experiences, created]);
        toast({ title: "Success", description: "Experience added" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to add experience", variant: "destructive" });
    }
  };

  const handleUpdateExperience = async (id: string, data: any) => {
    try {
      const response = await fetch(`/api/experience/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const updated = await response.json();
        setExperiences(experiences.map(e => e._id === id ? updated : e));
        toast({ title: "Success", description: "Experience updated" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience?")) return;

    try {
      const response = await fetch(`/api/experience/${id}`, { method: "DELETE" });
      if (response.ok) {
        setExperiences(experiences.filter(e => e._id !== id));
        toast({ title: "Success", description: "Experience deleted" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleAddSkill = async () => {
    const newSkill = {
      category: "New Category",
      icon: "Code",
      skills: ["Skill 1", "Skill 2"],
      order: skills.length,
    };

    try {
      const response = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSkill),
      });

      if (response.ok) {
        const created = await response.json();
        setSkills([...skills, created]);
        toast({ title: "Success", description: "Skill category added" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to add skill", variant: "destructive" });
    }
  };

  const handleUpdateSkill = async (id: string, data: any) => {
    try {
      const response = await fetch(`/api/skills/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const updated = await response.json();
        setSkills(skills.map(s => s._id === id ? updated : s));
        toast({ title: "Success", description: "Skill updated" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill category?")) return;

    try {
      const response = await fetch(`/api/skills/${id}`, { method: "DELETE" });
      if (response.ok) {
        setSkills(skills.filter(s => s._id !== id));
        toast({ title: "Success", description: "Skill deleted" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleAddProject = async () => {
    const newProject = {
      title: "New Project",
      description: "Project description",
      technologies: ["Tech 1", "Tech 2"],
      demoUrl: "https://demo.com",
      codeUrl: "https://github.com",
      order: projects.length,
      featured: false,
    };

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
      });

      if (response.ok) {
        const created = await response.json();
        setProjects([...projects, created]);
        toast({ title: "Success", description: "Project added" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to add project", variant: "destructive" });
    }
  };

  const handleUpdateProject = async (id: string, data: any) => {
    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const updated = await response.json();
        setProjects(projects.map(p => p._id === id ? updated : p));
        toast({ title: "Success", description: "Project updated" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const response = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (response.ok) {
        setProjects(projects.filter(p => p._id !== id));
        toast({ title: "Success", description: "Project deleted" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleAddAchievement = async () => {
    const newAchievement = {
      title: "New Achievement",
      description: "Achievement description",
      year: new Date().getFullYear().toString(),
      order: achievements.length,
    };

    try {
      const response = await fetch("/api/achievements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAchievement),
      });

      if (response.ok) {
        const created = await response.json();
        setAchievements([...achievements, created]);
        toast({ title: "Success", description: "Achievement added" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to add achievement", variant: "destructive" });
    }
  };

  const handleUpdateAchievement = async (id: string, data: any) => {
    try {
      const response = await fetch(`/api/achievements/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const updated = await response.json();
        setAchievements(achievements.map(a => a._id === id ? updated : a));
        toast({ title: "Success", description: "Achievement updated" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const handleDeleteAchievement = async (id: string) => {
    if (!confirm("Are you sure you want to delete this achievement?")) return;

    try {
      const response = await fetch(`/api/achievements/${id}`, { method: "DELETE" });
      if (response.ok) {
        setAchievements(achievements.filter(a => a._id !== id));
        toast({ title: "Success", description: "Achievement deleted" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleAddBlog = async () => {
    const newBlog = {
      title: "New Blog Post",
      description: "Blog description",
      date: new Date().toISOString().split('T')[0],
      url: "https://blog.com/post",
      order: blogs.length,
      published: true,
    };

    try {
      const response = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBlog),
      });

      if (response.ok) {
        const created = await response.json();
        setBlogs([...blogs, created]);
        toast({ title: "Success", description: "Blog added" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to add blog", variant: "destructive" });
    }
  };

  const handleUpdateBlog = async (id: string, data: any) => {
    try {
      const response = await fetch(`/api/blogs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const updated = await response.json();
        setBlogs(blogs.map(b => b._id === id ? updated : b));
        toast({ title: "Success", description: "Blog updated" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      const response = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      if (response.ok) {
        setBlogs(blogs.filter(b => b._id !== id));
        toast({ title: "Success", description: "Blog deleted" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setLocation("/admin/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <Tabs defaultValue="personal" className="space-y-4">
          <TabsList>
            <TabsTrigger value="personal">Settings</TabsTrigger>
            <TabsTrigger value="experience">Experience ({experiences.length})</TabsTrigger>
            <TabsTrigger value="skills">Skills ({skills.length})</TabsTrigger>
            <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
            <TabsTrigger value="achievements">Achievements ({achievements.length})</TabsTrigger>
            <TabsTrigger value="blogs">Blogs ({blogs.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {settings && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={settings.personal.name}
                          onChange={(e) => setSettings({
                            ...settings,
                            personal: { ...settings.personal, name: e.target.value }
                          })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          value={settings.personal.title}
                          onChange={(e) => setSettings({
                            ...settings,
                            personal: { ...settings.personal, title: e.target.value }
                          })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={settings.personal.email}
                          onChange={(e) => setSettings({
                            ...settings,
                            personal: { ...settings.personal, email: e.target.value }
                          })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={settings.personal.phone}
                          onChange={(e) => setSettings({
                            ...settings,
                            personal: { ...settings.personal, phone: e.target.value }
                          })}
                        />
                      </div>
                    </div>
                    <Button onClick={handleSaveSettings} disabled={saving}>
                      <Save className="w-4 h-4 mr-2" />
                      {saving ? "Saving..." : "Save Settings"}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experience">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Work Experience</h2>
                <Button onClick={handleAddExperience}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Experience
                </Button>
              </div>
              {experiences.map((exp) => (
                <Card key={exp._id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input
                          value={exp.title}
                          onChange={(e) => setExperiences(
                            experiences.map(e => e._id === exp._id ? {...e, title: e.target.value} : e)
                          )}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Company</Label>
                        <Input
                          value={exp.company}
                          onChange={(e) => setExperiences(
                            experiences.map(e => e._id === exp._id ? {...e, company: e.target.value} : e)
                          )}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Period</Label>
                      <Input
                        value={exp.period}
                        onChange={(e) => setExperiences(
                          experiences.map(e => e._id === exp._id ? {...e, period: e.target.value} : e)
                        )}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Responsibilities (one per line)</Label>
                      <Textarea
                        rows={4}
                        value={exp.responsibilities.join("\n")}
                        onChange={(e) => setExperiences(
                          experiences.map(e => e._id === exp._id ? {...e, responsibilities: e.target.value.split("\n")} : e)
                        )}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdateExperience(exp._id, exp)}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="destructive" onClick={() => handleDeleteExperience(exp._id)}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="skills">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Skills</h2>
                <Button onClick={handleAddSkill}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill Category
                </Button>
              </div>
              {skills.map((skill) => (
                <Card key={skill._id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Input
                        value={skill.category}
                        onChange={(e) => setSkills(
                          skills.map(s => s._id === skill._id ? {...s, category: e.target.value} : s)
                        )}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Skills (comma separated)</Label>
                      <Input
                        value={skill.skills.join(", ")}
                        onChange={(e) => setSkills(
                          skills.map(s => s._id === skill._id ? {...s, skills: e.target.value.split(",").map(x => x.trim())} : s)
                        )}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdateSkill(skill._id, skill)}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="destructive" onClick={() => handleDeleteSkill(skill._id)}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="projects">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Projects</h2>
                <Button onClick={handleAddProject}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
                </Button>
              </div>
              {projects.map((project) => (
                <Card key={project._id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input
                        value={project.title}
                        onChange={(e) => setProjects(
                          projects.map(p => p._id === project._id ? {...p, title: e.target.value} : p)
                        )}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea
                        value={project.description}
                        onChange={(e) => setProjects(
                          projects.map(p => p._id === project._id ? {...p, description: e.target.value} : p)
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Demo URL</Label>
                        <Input
                          value={project.demoUrl}
                          onChange={(e) => setProjects(
                            projects.map(p => p._id === project._id ? {...p, demoUrl: e.target.value} : p)
                          )}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Code URL</Label>
                        <Input
                          value={project.codeUrl}
                          onChange={(e) => setProjects(
                            projects.map(p => p._id === project._id ? {...p, codeUrl: e.target.value} : p)
                          )}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Technologies (comma separated)</Label>
                      <Input
                        value={project.technologies.join(", ")}
                        onChange={(e) => setProjects(
                          projects.map(p => p._id === project._id ? {...p, technologies: e.target.value.split(",").map(x => x.trim())} : p)
                        )}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdateProject(project._id, project)}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="destructive" onClick={() => handleDeleteProject(project._id)}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Achievements</h2>
                <Button onClick={handleAddAchievement}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Achievement
                </Button>
              </div>
              {achievements.map((achievement) => (
                <Card key={achievement._id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input
                          value={achievement.title}
                          onChange={(e) => setAchievements(
                            achievements.map(a => a._id === achievement._id ? {...a, title: e.target.value} : a)
                          )}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Year</Label>
                        <Input
                          value={achievement.year}
                          onChange={(e) => setAchievements(
                            achievements.map(a => a._id === achievement._id ? {...a, year: e.target.value} : a)
                          )}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea
                        value={achievement.description}
                        onChange={(e) => setAchievements(
                          achievements.map(a => a._id === achievement._id ? {...a, description: e.target.value} : a)
                        )}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdateAchievement(achievement._id, achievement)}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="destructive" onClick={() => handleDeleteAchievement(achievement._id)}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="blogs">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Blogs</h2>
                <Button onClick={handleAddBlog}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Blog
                </Button>
              </div>
              {blogs.map((blog) => (
                <Card key={blog._id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input
                        value={blog.title}
                        onChange={(e) => setBlogs(
                          blogs.map(b => b._id === blog._id ? {...b, title: e.target.value} : b)
                        )}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea
                        value={blog.description}
                        onChange={(e) => setBlogs(
                          blogs.map(b => b._id === blog._id ? {...b, description: e.target.value} : b)
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Date</Label>
                        <Input
                          type="date"
                          value={blog.date}
                          onChange={(e) => setBlogs(
                            blogs.map(b => b._id === blog._id ? {...b, date: e.target.value} : b)
                          )}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>URL</Label>
                        <Input
                          value={blog.url}
                          onChange={(e) => setBlogs(
                            blogs.map(b => b._id === blog._id ? {...b, url: e.target.value} : b)
                          )}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdateBlog(blog._id, blog)}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="destructive" onClick={() => handleDeleteBlog(blog._id)}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
