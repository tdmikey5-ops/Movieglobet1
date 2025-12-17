import { movies } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { Play, Star, Clock, Calendar, ChevronLeft, Share2, Plus } from "lucide-react";
import { Link } from "wouter";
import NotFound from "./not-found";
import { useToast } from "@/hooks/use-toast";

export default function MovieDetail() {
  const [match, params] = useRoute("/movie/:id");
  const { toast } = useToast();
  
  if (!match) return <NotFound />;
  
  const movie = movies.find(m => m.id === parseInt(params.id));
  
  if (!movie) return <NotFound />;

  const handleInteraction = (action: string) => {
    toast({
      title: action,
      description: `${action} for ${movie.title}`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="relative h-[60vh] md:h-[70vh]">
        <div className="absolute inset-0">
          <img 
            src={movie.backdrop} 
            alt={movie.title} 
            className="w-full h-full object-cover"
            data-testid="movie-backdrop"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        
        <Link href="/">
          <a 
            data-testid="link-back"
            className="absolute top-24 left-6 z-20 flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10"
          >
            <ChevronLeft className="h-5 w-5" /> Back to Browse
          </a>
        </Link>
      </div>
      
      <main className="max-w-7xl mx-auto px-6 -mt-32 relative z-10 pb-20">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Poster */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[300px] mx-auto md:mx-0 flex-shrink-0"
          >
            <div className="rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10">
              <img 
                src={movie.poster} 
                alt={movie.title} 
                className="w-full h-auto" 
                data-testid="movie-poster"
              />
            </div>
          </motion.div>
          
          {/* Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 pt-4 md:pt-12"
          >
            <h1 className="text-5xl md:text-7xl font-display text-white mb-4" data-testid="movie-title">{movie.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-300 mb-8 font-medium">
              <span className="flex items-center gap-2 text-yellow-400">
                <Star className="h-5 w-5 fill-current" /> 
                <span className="text-xl text-white" data-testid="text-rating">{movie.rating}</span>
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-5 w-5" /> <span data-testid="text-year">{movie.year}</span>
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5" /> <span data-testid="text-duration">{movie.duration}</span>
              </span>
              <div className="flex gap-2">
                {movie.genre.map(g => (
                  <span key={g} className="px-3 py-1 bg-white/10 rounded-full text-sm border border-white/10">
                    {g}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <button 
                onClick={() => handleInteraction("Starting Playback")}
                data-testid="button-play"
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg hover:shadow-primary/20"
              >
                <Play className="h-5 w-5 fill-current" /> Watch Now
              </button>
              <button 
                onClick={() => handleInteraction("Added to Watchlist")}
                data-testid="button-watchlist"
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-bold transition-colors border border-white/10"
              >
                <Plus className="h-5 w-5" /> Watchlist
              </button>
              <button 
                onClick={() => handleInteraction("Shared")}
                data-testid="button-share"
                className="flex items-center justify-center p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <Share2 className="h-5 w-5 text-white" />
              </button>
            </div>
            
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-display text-white mb-3 tracking-wide">Synopsis</h3>
                <p className="text-lg text-gray-300 leading-relaxed max-w-3xl" data-testid="movie-description">
                  {movie.description}
                </p>
              </section>
              
              <section>
                <h3 className="text-xl font-display text-white mb-3 tracking-wide">Cast & Crew</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <span className="block text-sm text-gray-400">Director</span>
                    <span className="block text-white font-medium">{movie.director}</span>
                  </div>
                  {movie.cast.map(actor => (
                    <div key={actor}>
                      <span className="block text-sm text-gray-400">Actor</span>
                      <span className="block text-white font-medium">{actor}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
