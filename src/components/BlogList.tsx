import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/services/api";
import { BlogCard } from "./BlogCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from "react-router-dom";

export const BlogList = () => {
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: getBlogs,
    });
    const { id } = useParams();

    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-3">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                    </div>
                ))}
            </div>
        );
    }

    if (error) {
        return <div className="p-4 text-destructive">Error loading blogs.</div>;
    }

    return (
        <div className="space-y-0">
            {blogs?.map((blog) => (
                <div key={blog.id} className="border-b last:border-0">
                    <BlogCard blog={blog} isActive={blog.id === id} />
                </div>
            ))}
        </div>
    );
};
