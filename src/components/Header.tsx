import { Button } from "./ui/button";
import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export const Header = () => {
    return (
        <header className="border-b bg-white sticky top-0 z-20">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <span>CA MONK</span>
                </Link>

                <nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors">Tools</a>
                    <a href="#" className="hover:text-primary transition-colors">Practice</a>
                    <a href="#" className="hover:text-primary transition-colors">Events</a>
                    <a href="#" className="hover:text-primary transition-colors">Job Board</a>
                    <a href="#" className="hover:text-primary transition-colors">Points</a>
                </nav>

                <Button className="font-semibold">
                    Profile
                </Button>
            </div>
        </header>
    );
};
