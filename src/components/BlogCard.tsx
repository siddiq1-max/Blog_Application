import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { TrendingUp, Briefcase, Scale, Lightbulb, Laptop, FileText } from "lucide-react";

interface BlogCardProps {
    blog: {
        id: string;
        title: string;
        category: string[];
        description: string;
        date: string;
    };
    isActive?: boolean;
}

const getCategoryIcon = (category: string) => {
    switch (category.toUpperCase()) {
        case 'FINANCE': return TrendingUp;
        case 'CAREER': return Briefcase;
        case 'REGULATIONS': return Scale;
        case 'SKILLS':
        case 'SOFT SKILLS': return Lightbulb;
        case 'TECHNOLOGY':
        case 'TECH': return Laptop;
        default: return FileText;
    }
};

export const BlogCard = ({ blog, isActive }: BlogCardProps) => {
    return (
        <Link to={`/blogs/${blog.id}`} className="block mb-4">
            <Card className={cn(
                "hover:shadow-md transition-shadow cursor-pointer h-full border-l-4 rounded-none border-y-0 border-r-0 text-left",
                isActive ? "border-l-primary bg-muted/50" : "border-l-transparent border-transparent"
            )}>
                <CardHeader>
                    <div className="flex gap-2 mb-2 flex-wrap">
                        {blog.category.map(cat => {
                            const Icon = getCategoryIcon(cat);
                            return (
                                <span key={cat} className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-sm">
                                    <Icon className="h-3 w-3" />
                                    {cat}
                                </span>
                            );
                        })}
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{blog.title}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">{blog.description}</CardDescription>
                </CardHeader>
            </Card>
        </Link>
    );
};
