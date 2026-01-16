import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import { getBlogById } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Share2 } from "lucide-react";

const BlogDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => getBlogById(id!),
        enabled: !!id,
    });

    if (isLoading) {
        return (
            <div className="p-8 space-y-6 max-w-3xl mx-auto">
                <Skeleton className="h-[300px] w-full rounded-xl" />
                <div className="space-y-4">
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return <div className="p-8 text-center text-destructive">Error loading blog.</div>;
    }

    return (
        <article className="max-w-4xl mx-auto p-6 md:p-8 animate-in fade-in duration-500">
            <Link to="/blogs" className="md:hidden">
                <Button variant="ghost" className="mb-4 pl-0 hover:pl-0">
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back to Blogs
                </Button>
            </Link>

            <figure className="w-full h-[300px] md:h-[400px] overflow-hidden rounded-xl mb-8 relative group">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </figure>

            <div className="space-y-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary uppercase tracking-wider">{blog.category.join(", ")}</span>
                    <span>•</span>
                    <span>{new Date(blog.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
                    {blog.title}
                </h1>

                <Button className="w-full md:w-auto bg-primary text-white hover:bg-primary/90 flex items-center gap-2">
                    <Share2 className="h-4 w-4" />
                    Share Article
                </Button>

                <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                    {blog.content.split('\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-4">{paragraph}</p>
                    ))}
                </div>
            </div>

            <div className="mt-12 pt-8 border-t flex justify-between items-center text-muted-foreground">
                <p>Written by <span className="font-semibold text-foreground">Ca Monk</span></p>
                <div className="flex gap-2">
                    {/* Share buttons placeholder */}
                </div>
            </div>
        </article>
    );
};

export default BlogDetail;
