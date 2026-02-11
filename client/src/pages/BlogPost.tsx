import { useParams, Link } from 'wouter';
import { useBlog } from '@/hooks/use-blogs';
import { formatDate, calculateReadTime, extractHeadings } from '@/utils/markdown';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Calendar, Clock, Tag, ArrowLeft } from 'lucide-react';

export default function BlogPost() {
    const { slug } = useParams();
    const { data: blog, isLoading } = useBlog(slug || '');

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#1a1f2e] flex items-center justify-center">
                <p className="text-white">Loading...</p>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="min-h-screen bg-[#1a1f2e] flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-light text-white mb-4">Blog Post Not Found</h1>
                    <Link href="/blogs">
                        <a className="text-blue-400 hover:text-blue-300">← Back to Blogs</a>
                    </Link>
                </div>
            </div>
        );
    }

    const readTime = calculateReadTime(blog.content);
    const headings = extractHeadings(blog.content);

    return (
        <div className="min-h-screen bg-[#1a1f2e]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Back Button */}
                <Link href="/blogs">
                    <a className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blogs
                    </a>
                </Link>

                {/* Article Header */}
                <article className="mb-16">
                    <header className="mb-8">
                        <h1 className="text-5xl font-light text-white mb-4 leading-tight">
                            {blog.title}
                        </h1>

                        <div className="flex flex-wrap gap-4 text-sm text-white/50 mb-6">
                            <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(blog.date)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{readTime} min read</span>
                            </div>
                        </div>

                        {blog.tags && blog.tags.length > 0 && (
                            <div className="flex items-center gap-2 flex-wrap">
                                <Tag className="w-4 h-4 text-white/50" />
                                {blog.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="bg-white/10 text-white/70 px-3 py-1 rounded-full text-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </header>

                    {/* Table of Contents (if there are headings) */}
                    {headings.length > 0 && (
                        <nav className="bg-white/5 border border-white/10 rounded-lg p-6 mb-8">
                            <h2 className="text-white font-medium mb-3">Table of Contents</h2>
                            <ul className="space-y-2">
                                {headings.map((heading, i) => (
                                    <li
                                        key={i}
                                        style={{ marginLeft: `${(heading.level - 1) * 1}rem` }}
                                    >
                                        <a
                                            href={`#${heading.id}`}
                                            className="text-white/70 hover:text-white transition-colors text-sm"
                                        >
                                            {heading.text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    {/* Blog Content */}
                    <div className="prose prose-invert prose-lg max-w-none">
                        <ReactMarkdown
                            components={{
                                h1: ({ node, ...props }) => (
                                    <h1 id={props.children ? String(props.children).toLowerCase().replace(/\s+/g, '-') : ''} {...props} className="text-4xl font-light text-white mt-8 mb-4 border-b border-white/10 pb-4" />
                                ),
                                h2: ({ node, ...props }) => (
                                    <h2 id={props.children ? String(props.children).toLowerCase().replace(/\s+/g, '-') : ''} {...props} className="text-3xl font-light text-white mt-8 mb-4" />
                                ),
                                h3: ({ node, ...props }) => (
                                    <h3 id={props.children ? String(props.children).toLowerCase().replace(/\s+/g, '-') : ''} {...props} className="text-2xl font-light text-white mt-6 mb-3" />
                                ),
                                p: ({ node, ...props }) => (
                                    <p {...props} className="text-white/80 mb-4 leading-relaxed" />
                                ),
                                a: ({ node, ...props }) => (
                                    <a {...props} className="text-blue-400 hover:text-blue-300 underline" />
                                ),
                                ul: ({ node, ...props }) => (
                                    <ul {...props} className="list-disc list-inside text-white/80 mb-4 space-y-2" />
                                ),
                                ol: ({ node, ...props }) => (
                                    <ol {...props} className="list-decimal list-inside text-white/80 mb-4 space-y-2" />
                                ),
                                blockquote: ({ node, ...props }) => (
                                    <blockquote {...props} className="border-l-4 border-blue-400 pl-4 italic text-white/70 my-4" />
                                ),
                                code({ node, inline, className, children, ...props }: any) {
                                    const match = /language-(\w+)/.exec(className || '');
                                    return !inline && match ? (
                                        <div className="my-6">
                                            <SyntaxHighlighter
                                                style={vscDarkPlus}
                                                language={match[1]}
                                                PreTag="div"
                                                {...props}
                                            >
                                                {String(children).replace(/\n$/, '')}
                                            </SyntaxHighlighter>
                                        </div>
                                    ) : (
                                        <code
                                            className="bg-white/10 text-blue-300 px-1.5 py-0.5 rounded text-sm"
                                            {...props}
                                        >
                                            {children}
                                        </code>
                                    );
                                },
                                img: ({ node, ...props }) => (
                                    <img {...props} className="rounded-lg my-6 w-full" alt={props.alt || ''} />
                                ),
                            }}
                        >
                            {blog.content}
                        </ReactMarkdown>
                    </div>
                </article>

                {/* Back to Blogs Footer */}
                <div className="border-t border-white/10 pt-8 text-center">
                    <Link href="/blogs">
                        <a className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Back to All Posts
                        </a>
                    </Link>
                </div>
            </div>
        </div>
    );
}
