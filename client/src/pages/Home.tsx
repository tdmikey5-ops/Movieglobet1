import { featuredMovie, movies } from "@/lib/mockData";
import MovieGrid from "@/components/MovieGrid";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Play, Info } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();

  const handlePlay = () => {
    toast({
      title: "Starting Playback",
      description: `Now playing: ${featuredMovie.title}`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative h-[85vh] w-full overflow-hidden flex items-end pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={featuredMovie.backdrop} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded bg-primary/20 text-primary border border-primary/30 text-xs font-bold tracking-wider mb-4">
              FEATURED FILM
            </span>
            <h1 className="text-6xl md:text-8xl font-display text-white mb-4 leading-none text-shadow" data-testid="hero-title">
              {featuredMovie.title}
            </h1>
            
            <div className="flex items-center gap-4 text-sm md:text-base text-gray-300 mb-6 font-medium">
              <span className="text-green-400 font-bold">{featuredMovie.rating * 10}% Match</span>
              <span>{featuredMovie.year}</span>
              <span>{featuredMovie.duration}</span>
              <span className="px-2 py-0.5 border border-gray-600 rounded text-xs">HD</span>
            </div>
            
            <p className="text-gray-300 text-lg mb-8 line-clamp-3 md:line-clamp-none max-w-xl leading-relaxed" data-testid="hero-description">
              {featuredMovie.description}
            </p>
            
            <div className="flex gap-4">
              <button 
                onClick={handlePlay}
                data-testid="button-play-hero"
                className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-gray-200 transition-colors"
              >
                <Play className="h-5 w-5 fill-current" /> Play Now
              </button>
              <Link href={`/movie/${featuredMovie.id}`}>
                <a 
                  data-testid="link-more-info"
                  className="flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-md font-bold hover:bg-white/30 transition-colors border border-white/10"
                >
                  <Info className="h-5 w-5" /> More Info
                </a>
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <MovieGrid title="Trending Now" movies={movies} />
        <MovieGrid title="New Releases" movies={[...movies].reverse()} />
        <MovieGrid title="Critically Acclaimed" movies={[...movies].sort((a, b) => b.rating - a.rating)} />
      </main>
    </div>
  );
}
