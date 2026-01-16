import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "@/services/api";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const schema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    category: z.string().min(1, "Category is required"), // Comma separated
    coverImage: z.string().url("Must be a valid URL").optional().or(z.literal('')),
    content: z.string().min(1, "Content is required"),
});

type FormData = z.infer<typeof schema>;

const CreateBlog = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const mutation = useMutation({
        mutationFn: (data: FormData) => createBlog({
            ...data,
            category: data.category.split(',').map(c => c.trim()),
            coverImage: (data.coverImage && data.coverImage.length > 0) ? data.coverImage : "https://images.pexels.com/photos/262508/pexels-photo-262508.jpeg",
        }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            navigate('/blogs');
        },
    });

    const onSubmit = (data: FormData) => {
        mutation.mutate(data);
    };

    return (
        <div className="max-w-2xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Link to="/blogs">
                <Button variant="ghost" className="mb-4 pl-0 hover:pl-0">
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back to Blogs
                </Button>
            </Link>
            <Card>
                <CardHeader>
                    <CardTitle>Create New Blog</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" {...register("title")} />
                            {errors.title && <p className="text-destructive text-sm">{errors.title.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">Categories (comma separated)</Label>
                            <Input id="category" placeholder="TECH, FINANCE" {...register("category")} />
                            {errors.category && <p className="text-destructive text-sm">{errors.category.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Short Description</Label>
                            <Textarea id="description" {...register("description")} />
                            {errors.description && <p className="text-destructive text-sm">{errors.description.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="coverImage">Cover Image URL (Optional)</Label>
                            <Input id="coverImage" placeholder="https://..." {...register("coverImage")} />
                            {errors.coverImage && <p className="text-destructive text-sm">{errors.coverImage.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="content">Content</Label>
                            <Textarea id="content" className="min-h-[200px]" {...register("content")} />
                            {errors.content && <p className="text-destructive text-sm">{errors.content.message}</p>}
                        </div>

                        <Button type="submit" className="w-full" disabled={mutation.isPending}>
                            {mutation.isPending ? "Creating..." : "Publish Blog"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default CreateBlog;
