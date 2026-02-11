import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, LogOut } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import MarkdownEditor from "@/components/editor/MarkdownEditor";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState<any>(null);
  const [editingBlog, setEditingBlog] = useState<any>(null);
  const [blogsList, setBlogsList] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
    fetchConfig();
    fetchBlogs();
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

  const fetchConfig = async () => {
    try {
      const response = await fetch("/api/portfolio/config");
      if (response.ok) {
        const data = await response.json();
        setConfig(data);
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to fetch configuration",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/portfolio/config", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(config),
      });

      if (response.ok) {
        queryClient.invalidateQueries({ queryKey: ["portfolio-config"] });
        toast({
          title: "Success",
          description: "Configuration saved successfully",
        });
      } else {
        throw new Error("Failed to save");
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to save configuration",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const fetchBlogs = async () => {
    try {
      const response = await fetch('/api/markdown/blogs');
      if (response.ok) {
        const blogs = await response.json();
        setBlogsList(blogs);
      }
    } catch (err) {
      console.error('Failed to fetch blogs:', err);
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

  const updateNestedValue = (path: string, value: any) => {
    const keys = path.split(".");
    const newConfig = { ...config };
    let current: any = newConfig;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      current[key] = { ...current[key] };
      current = current[key];
    }

    current[keys[keys.length - 1]] = value;
    setConfig(newConfig);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">No configuration found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <div className="space-x-2">
            <Button onClick={handleSave} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="personal" className="space-y-4">
          <TabsList>
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="blogs">Blogs</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={config.personal.name}
                      onChange={(e) => updateNestedValue("personal.name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={config.personal.title}
                      onChange={(e) => updateNestedValue("personal.title", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={config.personal.email}
                      onChange={(e) => updateNestedValue("personal.email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={config.personal.phone}
                      onChange={(e) => updateNestedValue("personal.phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={config.personal.location}
                      onChange={(e) => updateNestedValue("personal.location", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience</Label>
                    <Input
                      id="experience"
                      value={config.personal.experience}
                      onChange={(e) => updateNestedValue("personal.experience", e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input
                    id="tagline"
                    value={config.personal.tagline}
                    onChange={(e) => updateNestedValue("personal.tagline", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    rows={3}
                    value={config.personal.bio}
                    onChange={(e) => updateNestedValue("personal.bio", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="detailedBio">Detailed Bio</Label>
                  <Textarea
                    id="detailedBio"
                    rows={4}
                    value={config.personal.detailedBio}
                    onChange={(e) => updateNestedValue("personal.detailedBio", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experience">
            <Card>
              <CardHeader>
                <CardTitle>Work Experience</CardTitle>
                <CardDescription>Manage your work experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Entries</h4>
                  <Button size="sm" onClick={() => {
                    const newExp = [...config.experience, {
                      id: Date.now(),
                      title: "New Position",
                      company: "Company",
                      period: "2024 - Present",
                      responsibilities: []
                    }];
                    setConfig({ ...config, experience: newExp });
                  }}>
                    <Plus className="w-4 h-4 mr-2" /> Add
                  </Button>
                </div>
                <div className="space-y-4">
                  {config.experience.map((exp: any, index: number) => (
                    <Card key={exp.id}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Title</Label>
                            <Input
                              value={exp.title}
                              onChange={(e) => {
                                const newExp = config.experience.map((item: any, i: number) =>
                                  i === index ? { ...item, title: e.target.value } : item
                                );
                                setConfig({ ...config, experience: newExp });
                              }}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Company</Label>
                            <Input
                              value={exp.company}
                              onChange={(e) => {
                                const newExp = config.experience.map((item: any, i: number) =>
                                  i === index ? { ...item, company: e.target.value } : item
                                );
                                setConfig({ ...config, experience: newExp });
                              }}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Period</Label>
                          <Input
                            value={exp.period}
                            onChange={(e) => {
                              const newExp = config.experience.map((item: any, i: number) =>
                                i === index ? { ...item, period: e.target.value } : item
                              );
                              setConfig({ ...config, experience: newExp });
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Responsibilities (one per line)</Label>
                          <Textarea
                            rows={4}
                            value={exp.responsibilities.join("\n")}
                            onChange={(e) => {
                              const newExp = config.experience.map((item: any, i: number) =>
                                i === index ? { ...item, responsibilities: e.target.value.split("\n") } : item
                              );
                              setConfig({ ...config, experience: newExp });
                            }}
                          />
                        </div>
                        <Button variant="outline" size="sm" className="mt-2 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => {
                          const newExp = config.experience.filter((_: any, i: number) => i !== index);
                          setConfig({ ...config, experience: newExp });
                        }}>
                          <Trash2 className="w-4 h-4 mr-2" /> Remove Position
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Skills</CardTitle>
                    <CardDescription>Manage your skills by category</CardDescription>
                  </div>
                  <Button size="sm" onClick={() => {
                    const newSkills = [...config.skills, {
                      category: "New Category",
                      icon: "Code2",
                      skills: []
                    }];
                    setConfig({ ...config, skills: newSkills });
                  }}>
                    <Plus className="w-4 h-4 mr-2" /> Add Category
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {config.skills.map((skillGroup: any, index: number) => (
                    <Card key={index}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                          <Label>Category</Label>
                          <Input
                            value={skillGroup.category}
                            onChange={(e) => {
                              const newSkills = config.skills.map((item: any, i: number) =>
                                i === index ? { ...item, category: e.target.value } : item
                              );
                              setConfig({ ...config, skills: newSkills });
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Skills (comma separated)</Label>
                          <Input
                            value={skillGroup.skills.join(", ")}
                            onChange={(e) => {
                              const newSkills = config.skills.map((item: any, i: number) =>
                                i === index ? { ...item, skills: e.target.value.split(",").map((s: string) => s.trim()) } : item
                              );
                              setConfig({ ...config, skills: newSkills });
                            }}
                          />
                        </div>
                        <Button variant="outline" size="sm" className="mt-2 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => {
                          const newSkills = config.skills.filter((_: any, i: number) => i !== index);
                          setConfig({ ...config, skills: newSkills });
                        }}>
                          <Trash2 className="w-4 h-4 mr-2" /> Remove Category
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Projects</CardTitle>
                    <CardDescription>Manage your project portfolio</CardDescription>
                  </div>
                  <Button size="sm" onClick={() => {
                    const newProjects = [...config.projects, {
                      id: Date.now(),
                      title: "New Project",
                      description: "Description",
                      technologies: [],
                      demoUrl: "#",
                      codeUrl: "#"
                    }];
                    setConfig({ ...config, projects: newProjects });
                  }}>
                    <Plus className="w-4 h-4 mr-2" /> Add Project
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {config.projects.map((project: any, index: number) => (
                    <Card key={project.id}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input
                            value={project.title}
                            onChange={(e) => {
                              const newProjects = config.projects.map((item: any, i: number) =>
                                i === index ? { ...item, title: e.target.value } : item
                              );
                              setConfig({ ...config, projects: newProjects });
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            rows={3}
                            value={project.description}
                            onChange={(e) => {
                              const newProjects = config.projects.map((item: any, i: number) =>
                                i === index ? { ...item, description: e.target.value } : item
                              );
                              setConfig({ ...config, projects: newProjects });
                            }}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Demo URL</Label>
                            <Input
                              value={project.demoUrl}
                              onChange={(e) => {
                                const newProjects = config.projects.map((item: any, i: number) =>
                                  i === index ? { ...item, demoUrl: e.target.value } : item
                                );
                                setConfig({ ...config, projects: newProjects });
                              }}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Code URL</Label>
                            <Input
                              value={project.codeUrl}
                              onChange={(e) => {
                                const newProjects = config.projects.map((item: any, i: number) =>
                                  i === index ? { ...item, codeUrl: e.target.value } : item
                                );
                                setConfig({ ...config, projects: newProjects });
                              }}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Technologies (comma separated)</Label>
                          <Input
                            value={project.technologies.join(", ")}
                            onChange={(e) => {
                              const newProjects = config.projects.map((item: any, i: number) =>
                                i === index ? { ...item, technologies: e.target.value.split(",").map((s: string) => s.trim()) } : item
                              );
                              setConfig({ ...config, projects: newProjects });
                            }}
                          />
                        </div>
                        <Button variant="outline" size="sm" className="mt-2 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => {
                          const newProjects = config.projects.filter((_: any, i: number) => i !== index);
                          setConfig({ ...config, projects: newProjects });
                        }}>
                          <Trash2 className="w-4 h-4 mr-2" /> Remove Project
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Achievements</CardTitle>
                    <CardDescription>Manage your achievements and awards</CardDescription>
                  </div>
                  <Button size="sm" onClick={() => {
                    const newAchievements = [...config.achievements, {
                      id: Date.now(),
                      title: "New Achievement",
                      description: "Description",
                      year: "2024"
                    }];
                    setConfig({ ...config, achievements: newAchievements });
                  }}>
                    <Plus className="w-4 h-4 mr-2" /> Add Achievement
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {config.achievements.map((achievement: any, index: number) => (
                    <Card key={achievement.id}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Title</Label>
                            <Input
                              value={achievement.title}
                              onChange={(e) => {
                                const newAchievements = config.achievements.map((item: any, i: number) =>
                                  i === index ? { ...item, title: e.target.value } : item
                                );
                                setConfig({ ...config, achievements: newAchievements });
                              }}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Year</Label>
                            <Input
                              value={achievement.year}
                              onChange={(e) => {
                                const newAchievements = config.achievements.map((item: any, i: number) =>
                                  i === index ? { ...item, year: e.target.value } : item
                                );
                                setConfig({ ...config, achievements: newAchievements });
                              }}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            rows={2}
                            value={achievement.description}
                            onChange={(e) => {
                              const newAchievements = config.achievements.map((item: any, i: number) =>
                                i === index ? { ...item, description: e.target.value } : item
                              );
                              setConfig({ ...config, achievements: newAchievements });
                            }}
                          />
                        </div>
                        <Button variant="outline" size="sm" className="mt-2 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => {
                          const newAchievements = config.achievements.filter((_: any, i: number) => i !== index);
                          setConfig({ ...config, achievements: newAchievements });
                        }}>
                          <Trash2 className="w-4 h-4 mr-2" /> Remove Achievement
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="blogs">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Blog Posts</CardTitle>
                    <CardDescription>Write and manage your blog posts in Markdown</CardDescription>
                  </div>
                  <Button size="sm" onClick={async () => {
                    const slug = `new-post-${Date.now()}`;
                    const newBlog = {
                      title: "New Blog Post",
                      date: new Date().toISOString().split('T')[0],
                      description: "Enter a short description",
                      tags: [],
                      slug,
                      content: "# New Blog Post\n\nStart writing your blog post here..."
                    };

                    try {
                      const response = await fetch('/api/markdown/blogs', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(newBlog)
                      });

                      if (response.ok) {
                        toast({
                          title: "Blog created",
                          description: "New blog post created successfully"
                        });
                        // Refresh blog list
                        fetchBlogs();
                      } else {
                        const errorData = await response.json();
                        throw new Error(errorData.message || "Failed to create blog post");
                      }
                    } catch (err: any) {
                      toast({
                        title: "Error",
                        description: err.message || "Failed to create blog post",
                        variant: "destructive"
                      });
                    }
                  }}>
                    <Plus className="w-4 h-4 mr-2" /> New Blog
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {editingBlog ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b">
                      <h3 className="text-lg font-medium">Editing: {editingBlog.title}</h3>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingBlog(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={async () => {
                            try {
                              const response = await fetch(`/api/markdown/blogs/${editingBlog.slug}`, {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(editingBlog)
                              });

                              if (response.ok) {
                                toast({
                                  title: "Success",
                                  description: "Blog post updated successfully"
                                });
                                setEditingBlog(null);
                                fetchBlogs();
                              }
                            } catch (err) {
                              toast({
                                title: "Error",
                                description: "Failed to update blog post",
                                variant: "destructive"
                              });
                            }
                          }}
                        >
                          <Save className="w-4 h-4 mr-2" /> Save Blog
                        </Button>
                      </div>
                    </div>
                    <MarkdownEditor
                      value={editingBlog.content}
                      onChange={(content) => setEditingBlog({ ...editingBlog, content })}
                      frontmatter={{
                        title: editingBlog.title,
                        description: editingBlog.description,
                        tags: editingBlog.tags,
                        date: editingBlog.date
                      }}
                      onFrontmatterChange={(field, value) => {
                        const updates: any = { [field]: value };
                        // Auto-generate slug from title
                        if (field === 'title' && value) {
                          const slugify = require('slugify');
                          updates.slug = slugify(value, { lower: true, strict: true });
                        }
                        setEditingBlog({ ...editingBlog, ...updates });
                      }}
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    {blogsList.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">
                        No blog posts yet. Click "New Blog" to create your first post.
                      </p>
                    ) : (
                      blogsList.map((blog: any) => (
                        <Card key={blog.slug}>
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-medium text-lg mb-1">{blog.title}</h4>
                                <p className="text-sm text-muted-foreground mb-2">{blog.description}</p>
                                <div className="flex gap-2 items-center text-xs text-muted-foreground">
                                  <span>{blog.date}</span>
                                  {blog.tags && blog.tags.length > 0 && (
                                    <>
                                      <span>•</span>
                                      <div className="flex gap-1">
                                        {blog.tags.map((tag: string, i: number) => (
                                          <span key={i} className="bg-muted px-2 py-0.5 rounded">{tag}</span>
                                        ))}
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={async () => {
                                    try {
                                      const response = await fetch(`/api/markdown/blogs/${blog.slug}`);
                                      if (response.ok) {
                                        const fullBlog = await response.json();
                                        setEditingBlog(fullBlog);
                                      }
                                    } catch (err) {
                                      toast({
                                        title: "Error",
                                        description: "Failed to load blog post",
                                        variant: "destructive"
                                      });
                                    }
                                  }}
                                >
                                  Edit
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                  onClick={async () => {
                                    if (confirm('Are you sure you want to delete this blog post?')) {
                                      try {
                                        const response = await fetch(`/api/markdown/blogs/${blog.slug}`, {
                                          method: 'DELETE'
                                        });

                                        if (response.ok) {
                                          toast({
                                            title: "Success",
                                            description: "Blog post deleted successfully"
                                          });
                                          fetchBlogs();
                                        }
                                      } catch (err) {
                                        toast({
                                          title: "Error",
                                          description: "Failed to delete blog post",
                                          variant: "destructive"
                                        });
                                      }
                                    }
                                  }}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
