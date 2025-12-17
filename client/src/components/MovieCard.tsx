import { Link } from "wouter";
import { Movie } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

export default function MovieCard({ movie, index = 0 }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.id}`}>
      <motion.div
        className="group relative cursor-pointer overflow-hidden rounded-xl bg-card shadow-lg transition-all hover:shadow-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        whileHover={{ scale: 1.02 }}
        data-testid={`movie-card-${movie.id}`}
      >
        <div className="aspect-[2/3] w-full overflow-hidden">
          <img
            src={movie.poster}
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
            <h3 className="font-display text-xl leading-tight text-white mb-1">{movie.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="flex items-center gap-1 text-yellow-500">
                <Star className="h-3 w-3 fill-current" /> {movie.rating}
              </span>
              <span>•</span>
              <span>{movie.year}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
