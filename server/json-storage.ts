import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';

export interface BlogMetadata {
    title: string;
    date: string;
    description: string;
    tags: string[];
    slug: string;
}

export interface Blog extends BlogMetadata {
    content: string;
}

export class JsonStorage {
    private filePath: string;
    private blogsDir: string;

    constructor() {
        this.filePath = path.resolve(process.cwd(), 'client', 'src', 'portfolio-config.json');
        this.blogsDir = path.resolve(process.cwd(), 'server', 'data', 'blogs');
    }

    async getConfig() {
        try {
            const data = await fs.readFile(this.filePath, 'utf-8');
            return JSON.parse(data);
        } catch (err) {
            console.error('Error reading config file:', err);
            throw new Error('Could not read configuration');
        }
    }

    async saveConfig(config: any) {
        try {
            await fs.writeFile(this.filePath, JSON.stringify(config, null, 2), 'utf-8');
            return config;
        } catch (err) {
            console.error('Error writing config file:', err);
            throw new Error('Could not save configuration');
        }
    }

    // Blog methods
    async getAllBlogMetadata(): Promise<BlogMetadata[]> {
        try {
            // Ensure directory exists
            await fs.mkdir(this.blogsDir, { recursive: true });

            const files = await fs.readdir(this.blogsDir);
            const mdFiles = files.filter(file => file.endsWith('.md'));

            const blogs = await Promise.all(
                mdFiles.map(async (file) => {
                    const filePath = path.join(this.blogsDir, file);
                    const content = await fs.readFile(filePath, 'utf-8');
                    const { data } = matter(content);

                    return {
                        title: data.title || 'Untitled',
                        date: data.date || new Date().toISOString().split('T')[0],
                        description: data.description || '',
                        tags: data.tags || [],
                        slug: data.slug || file.replace('.md', '')
                    } as BlogMetadata;
                })
            );

            // Sort by date, newest first
            return blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        } catch (err) {
            console.error('Error reading blog metadata:', err);
            return [];
        }
    }

    async getBlogMarkdown(slug: string): Promise<Blog | null> {
        try {
            const filePath = path.join(this.blogsDir, `${slug}.md`);
            const fileContent = await fs.readFile(filePath, 'utf-8');
            const { data, content } = matter(fileContent);

            return {
                title: data.title || 'Untitled',
                date: data.date || new Date().toISOString().split('T')[0],
                description: data.description || '',
                tags: data.tags || [],
                slug: data.slug || slug,
                content
            };
        } catch (err) {
            console.error(`Error reading blog ${slug}:`, err);
            return null;
        }
    }

    async saveBlogMarkdown(slug: string, blog: Blog): Promise<void> {
        try {
            // Ensure directory exists
            await fs.mkdir(this.blogsDir, { recursive: true });

            const frontmatter = {
                title: blog.title,
                date: blog.date,
                description: blog.description,
                tags: blog.tags,
                slug: blog.slug || slug
            };

            const fileContent = matter.stringify(blog.content, frontmatter);
            const filePath = path.join(this.blogsDir, `${slug}.md`);

            await fs.writeFile(filePath, fileContent, 'utf-8');
        } catch (err) {
            console.error(`Error saving blog ${slug}:`, err);
            throw new Error('Could not save blog');
        }
    }

    async deleteBlog(slug: string): Promise<void> {
        try {
            const filePath = path.join(this.blogsDir, `${slug}.md`);
            await fs.unlink(filePath);
        } catch (err) {
            console.error(`Error deleting blog ${slug}:`, err);
            throw new Error('Could not delete blog');
        }
    }
}

export const jsonStorage = new JsonStorage();
