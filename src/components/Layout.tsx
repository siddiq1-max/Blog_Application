import { Outlet, Link } from "react-router-dom";
import { BlogList } from "./BlogList";
import { Button } from "./ui/button";
import { PlusCircle } from "lucide-react";
import { Header } from "./Header";

export const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <Header />
            <div className="bg-white border-b py-8 text-center mb-6">
                <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">CA Monk Blog</h1>
                <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                    Stay updated with the latest trends in finance, accounting, and career growth
                </p>
            </div>

            <div className="flex flex-1 container mx-auto max-w-7xl gap-6 px-4">
                <aside className="w-full md:w-[350px] flex-shrink-0 bg-white rounded-lg border h-[calc(100vh-200px)] sticky top-24 flex flex-col hidden md:flex">
                    <div className="p-4 border-b flex justify-between items-center">
                        <h2 className="font-semibold text-lg">Latest Articles</h2>
                        <Link to="/create">
                            <Button size="sm" variant="ghost">
                                <PlusCircle className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <BlogList />
                    </div>
                </aside>
                <main className="flex-1 bg-white rounded-lg border min-h-[500px]">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
