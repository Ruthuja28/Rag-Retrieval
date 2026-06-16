import { Link, useNavigate } from "react-router-dom";
import { FileText, History, Heart, Upload, LogOut } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { UserButton, useUser } from "@clerk/clerk-react";

export function Header() {
  const navigate = useNavigate();
  const { isSignedIn } = useUser();

  if (!isSignedIn) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-all duration-300 transform hover:scale-105">
          <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">RAG Retrieval</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-1">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="hover:bg-primary/10 transition-all duration-300 rounded-lg px-4 py-2"
          >
            <FileText className="h-4 w-4 mr-2" />
            Documents
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/upload")}
            className="hover:bg-primary/10 transition-all duration-300 rounded-lg px-4 py-2"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/history")}
            className="hover:bg-primary/10 transition-all duration-300 rounded-lg px-4 py-2"
          >
            <History className="h-4 w-4 mr-2" />
            History
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/favorites")}
            className="hover:bg-primary/10 transition-all duration-300 rounded-lg px-4 py-2"
          >
            <Heart className="h-4 w-4 mr-2" />
            Favorites
          </Button>
        </nav>

        <div className="flex items-center space-x-3">
          <ThemeToggle />
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  );
}
