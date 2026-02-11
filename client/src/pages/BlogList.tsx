import { Link } from 'wouter';
import { useBlogs } from '@/hooks/use-blogs';
import { formatDate, calculateReadTime } from '@/utils/markdown';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function BlogList() {
    const { data: blogs, isLoading } = useBlogs();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#1a1f2e] flex items-center justify-center">
                <p className="text-white">Loading blogs...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#1a1f2e] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12">
                    <Link href="/">
                        <a className="text-white/70 hover:text-white transition-colors mb-4 inline-block">
                            ← Back to Home
                        </a>
                    </Link>
                    <h1 className="text-5xl font-light text-white mb-4">Blog</h1>
                    <p className="text-white/70 text-lg">
                        Thoughts, tutorials, and insights on web development
                    </p>
                </header>

                {!blogs || blogs.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-white/50 text-lg">No blog posts yet. Check back soon!</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {blogs.map((blog) => (
                            <Link key={blog.slug} href={`/blog/${blog.slug}`}>
                                <a className="block group">
                                    <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                                        <CardContent className="p-6">
                                            <h2 className="text-2xl font-medium text-white mb-2 group-hover:text-blue-400 transition-colors">
                                                {blog.title}
                                            </h2>
                                            <p className="text-white/70 mb-4">
                                                {blog.description}
                                            </p>
                                            <div className="flex flex-wrap gap-4 text-sm text-white/50">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{formatDate(blog.date)}</span>
                                                </div>
                                                {blog.tags && blog.tags.length > 0 && (
                                                    <div className="flex items-center gap-2">
                                                        <Tag className="w-4 h-4" />
                                                        <div className="flex gap-2">
                                                            {blog.tags.map((tag, i) => (
                                                                <span
                                                                    key={i}
                                                                    className="bg-white/10 px-2 py-0.5 rounded text-xs"
                                                                >
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </a>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
