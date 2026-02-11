import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { BlogMetadata, Blog } from '../../server/json-storage';

/**
 * Fetch all blog metadata
 */
export function useBlogs() {
    return useQuery({
        queryKey: ['blogs'],
        queryFn: async (): Promise<BlogMetadata[]> => {
            // In production, blogs metadata should be fetched from the bundled config
            if (import.meta.env.PROD) {
                // For static deployment, we'll fetch from a blogs-index.json file
                // that will be generated during build
                try {
                    const response = await fetch('/blogs/index.json');
                    if (!response.ok) return [];
                    return await response.json();
                } catch {
                    return [];
                }
            }

            // In development, fetch from API
            const response = await fetch('/api/markdown/blogs');
            if (!response.ok) {
                throw new Error('Failed to fetch blogs');
            }
            return await response.json();
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}

/**
 * Fetch a single blog by slug
 */
export function useBlog(slug: string) {
    return useQuery({
        queryKey: ['blog', slug],
        queryFn: async (): Promise<Blog | null> => {
            // In production, fetch markdown file directly
            if (import.meta.env.PROD) {
                try {
                    const response = await fetch(`/blogs/${slug}.md`);
                    if (!response.ok) return null;

                    const markdown = await response.text();

                    // Parse frontmatter and content
                    const matter = await import('gray-matter');
                    const { data, content } = matter.default(markdown);

                    return {
                        title: data.title || 'Untitled',
                        date: data.date || '',
                        description: data.description || '',
                        tags: data.tags || [],
                        slug: data.slug || slug,
                        content
                    };
                } catch {
                    return null;
                }
            }

            // In development, fetch from API
            const response = await fetch(`/api/markdown/blogs/${slug}`);
            if (!response.ok) {
                return null;
            }
            return await response.json();
        },
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}

/**
 * Create a new blog (admin only)
 */
export function useCreateBlog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (blog: Blog) => {
            const response = await fetch('/api/markdown/blogs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(blog),
            });

            if (!response.ok) {
                throw new Error('Failed to create blog');
            }

            return await response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
}

/**
 * Update an existing blog (admin only)
 */
export function useUpdateBlog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ slug, blog }: { slug: string; blog: Blog }) => {
            const response = await fetch(`/api/markdown/blogs/${slug}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(blog),
            });

            if (!response.ok) {
                throw new Error('Failed to update blog');
            }

            return await response.json();
        },
        onSuccess: (_, { slug }) => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            queryClient.invalidateQueries({ queryKey: ['blog', slug] });
        },
    });
}

/**
 * Delete a blog (admin only)
 */
export function useDeleteBlog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (slug: string) => {
            const response = await fetch(`/api/markdown/blogs/${slug}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Failed to delete blog');
            }

            return await response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
}
