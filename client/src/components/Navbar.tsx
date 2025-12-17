import { Link } from "wouter";
import { Search, Film } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      toast({
        title: "Searching...",
        description: `Searching for "${(e.target as HTMLInputElement).value}"`,
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        scrolled ? "bg-background/90 backdrop-blur-md shadow-md py-3" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group cursor-pointer" data-testid="link-home">
            <Film className="h-8 w-8 text-primary transition-transform group-hover:rotate-12" />
            <span className="font-display text-2xl tracking-wider text-white">CINEVERSE</span>
          </a>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search movies..." 
              onKeyDown={handleSearch}
              data-testid="input-search"
              className="bg-white/10 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white/15 w-64 transition-all"
            />
          </div>
          
          <button 
            data-testid="button-login"
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            Login
          </button>
          <button 
            data-testid="button-signup"
            className="bg-primary hover:bg-primary/90 text-white text-sm font-bold py-2 px-4 rounded-full transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_20px_rgba(220,38,38,0.5)]"
          >
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}
