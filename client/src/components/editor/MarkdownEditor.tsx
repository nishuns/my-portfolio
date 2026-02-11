import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bold, Italic, Code, List, ListOrdered, Heading1, Heading2, Link as LinkIcon } from 'lucide-react';
import styles from './MarkdownEditor.module.css';

interface MarkdownEditorProps {
    value: string;
    onChange: (value: string) => void;
    frontmatter: {
        title: string;
        description: string;
        tags: string[];
        date: string;
    };
    onFrontmatterChange: (field: string, value: any) => void;
}

export default function MarkdownEditor({
    value,
    onChange,
    frontmatter,
    onFrontmatterChange
}: MarkdownEditorProps) {
    const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'split'>('split');

    const insertMarkdown = (before: string, after: string = '') => {
        const textarea = document.querySelector('textarea[name="markdown"]') as HTMLTextAreaElement;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end);
        const newText = value.substring(0, start) + before + selectedText + after + value.substring(end);

        onChange(newText);

        // Restore cursor position
        setTimeout(() => {
            textarea.focus();
            const newCursorPos = start + before.length + selectedText.length;
            textarea.setSelectionRange(newCursorPos, newCursorPos);
        }, 0);
    };

    return (
        <div className={styles.container}>
            {/* Frontmatter Editor */}
            <div className={styles.frontmatter}>
                <h3 className="text-sm font-medium mb-3">Blog Metadata</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                        <Label htmlFor="blog-title">Title</Label>
                        <Input
                            id="blog-title"
                            value={frontmatter.title}
                            onChange={(e) => onFrontmatterChange('title', e.target.value)}
                            placeholder="Blog post title"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="blog-date">Date</Label>
                        <Input
                            id="blog-date"
                            type="date"
                            value={frontmatter.date}
                            onChange={(e) => onFrontmatterChange('date', e.target.value)}
                        />
                    </div>
                </div>
                <div className="space-y-2 mb-4">
                    <Label htmlFor="blog-description">Description</Label>
                    <Input
                        id="blog-description"
                        value={frontmatter.description}
                        onChange={(e) => onFrontmatterChange('description', e.target.value)}
                        placeholder="Short description"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="blog-tags">Tags (comma separated)</Label>
                    <Input
                        id="blog-tags"
                        value={frontmatter.tags.join(', ')}
                        onChange={(e) => onFrontmatterChange('tags', e.target.value.split(',').map((t: string) => t.trim()))}
                        placeholder="react, typescript, tutorial"
                    />
                </div>
            </div>

            {/* Toolbar */}
            <div className={styles.toolbar}>
                <div className={styles.toolbarGroup}>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('**', '**')}
                        title="Bold"
                    >
                        <Bold className="w-4 h-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('*', '*')}
                        title="Italic"
                    >
                        <Italic className="w-4 h-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('`', '`')}
                        title="Inline Code"
                    >
                        <Code className="w-4 h-4" />
                    </Button>
                </div>
                <div className={styles.toolbarGroup}>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('# ', '')}
                        title="Heading 1"
                    >
                        <Heading1 className="w-4 h-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('## ', '')}
                        title="Heading 2"
                    >
                        <Heading2 className="w-4 h-4" />
                    </Button>
                </div>
                <div className={styles.toolbarGroup}>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('- ', '')}
                        title="Unordered List"
                    >
                        <List className="w-4 h-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('1. ', '')}
                        title="Ordered List"
                    >
                        <ListOrdered className="w-4 h-4" />
                    </Button>
                </div>
                <div className={styles.toolbarGroup}>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertMarkdown('[', '](url)')}
                        title="Link"
                    >
                        <LinkIcon className="w-4 h-4" />
                    </Button>
                </div>

                <div className={styles.viewToggle}>
                    <Button
                        type="button"
                        variant={activeTab === 'edit' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setActiveTab('edit')}
                    >
                        Edit
                    </Button>
                    <Button
                        type="button"
                        variant={activeTab === 'split' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setActiveTab('split')}
                    >
                        Split
                    </Button>
                    <Button
                        type="button"
                        variant={activeTab === 'preview' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setActiveTab('preview')}
                    >
                        Preview
                    </Button>
                </div>
            </div>

            {/* Editor and Preview */}
            <div className={styles.editorContainer}>
                {(activeTab === 'edit' || activeTab === 'split') && (
                    <div className={styles.editorPanel}>
                        <Textarea
                            name="markdown"
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            placeholder="Write your blog post in Markdown..."
                            className={styles.textarea}
                        />
                    </div>
                )}
                {(activeTab === 'preview' || activeTab === 'split') && (
                    <div className={styles.previewPanel}>
                        <div className={styles.markdownPreview}>
                            <ReactMarkdown
                                components={{
                                    code({ node, inline, className, children, ...props }: any) {
                                        const match = /language-(\w+)/.exec(className || '');
                                        return !inline && match ? (
                                            <SyntaxHighlighter
                                                style={vscDarkPlus}
                                                language={match[1]}
                                                PreTag="div"
                                                {...props}
                                            >
                                                {String(children).replace(/\n$/, '')}
                                            </SyntaxHighlighter>
                                        ) : (
                                            <code className={className} {...props}>
                                                {children}
                                            </code>
                                        );
                                    }
                                }}
                            >
                                {value || '*Preview will appear here...*'}
                            </ReactMarkdown>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
