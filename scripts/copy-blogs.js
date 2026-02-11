import fs from 'fs-extra';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function copyBlogs() {
    const sourceDir = path.join(__dirname, '..', 'server', 'data', 'blogs');
    const targetDir = path.join(__dirname, '..', 'public', 'blogs');

    try {
        // Ensure source directory exists
        await fs.ensureDir(sourceDir);
        await fs.ensureDir(targetDir);

        // Check if source directory is empty or doesn't exist
        if (!fs.existsSync(sourceDir)) {
            console.log('Source blog directory empty or missing, skipping blog copy.');
            return;
        }

        const files = await fs.readdir(sourceDir);
        const blogs = [];

        for (const file of files) {
            if (!file.endsWith('.md')) continue;

            const content = await fs.readFile(path.join(sourceDir, file), 'utf-8');
            const { data } = matter(content);
            
            // Add to blogs index
            blogs.push({
                ...data,
                slug: data.slug || file.replace('.md', '')
            });

            // Copy file
            await fs.copy(
                path.join(sourceDir, file),
                path.join(targetDir, file)
            );
        }

        // Sort blogs by date desc
        blogs.sort((a, b) => new Date(b.date) - new Date(a.date));

        // Write index.json
        await fs.writeJSON(path.join(targetDir, 'index.json'), blogs, { spaces: 2 });

        console.log('✓ Blog markdown files copied and index.json generated in public/blogs/');
    } catch (error) {
        console.error('Error copying blog files:', error);
        process.exit(1);
    }
}

copyBlogs();