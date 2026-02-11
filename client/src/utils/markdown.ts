import slugify from 'slugify';
import matter from 'gray-matter';

export interface BlogFrontmatter {
    title: string;
    date: string;
    description: string;
    tags: string[];
    slug: string;
}

/**
 * Generate a URL-friendly slug from a title
 */
export function generateSlug(title: string): string {
    return slugify(title, {
        lower: true,
        strict: true,
        remove: /[*+~.()'"!:@]/g
    });
}

/**
 * Parse YAML frontmatter from markdown content
 */
export function parseFrontmatter(markdown: string): {
    frontmatter: Partial<BlogFrontmatter>;
    content: string;
} {
    const { data, content } = matter(markdown);
    return {
        frontmatter: data as Partial<BlogFrontmatter>,
        content
    };
}

/**
 * Calculate estimated read time in minutes
 */
export function calculateReadTime(content: string): number {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return Math.max(1, minutes); // At least 1 minute
}

/**
 * Extract headings from markdown for table of contents
 */
export function extractHeadings(markdown: string): Array<{
    level: number;
    text: string;
    id: string;
}> {
    const headingRegex = /^(#{1,6})\s+(.+)$/gm;
    const headings: Array<{ level: number; text: string; id: string }> = [];

    let match;
    while ((match = headingRegex.exec(markdown)) !== null) {
        const level = match[1].length;
        const text = match[2].trim();
        const id = generateSlug(text);

        headings.push({ level, text, id });
    }

    return headings;
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
