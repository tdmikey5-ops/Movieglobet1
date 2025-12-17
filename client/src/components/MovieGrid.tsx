import { Movie } from "@/lib/mockData";
import MovieCard from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
  title: string;
}

export default function MovieGrid({ movies, title }: MovieGridProps) {
  return (
    <section className="py-8" data-testid={`movie-grid-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h2 className="text-3xl font-display text-white mb-6 pl-4 border-l-4 border-primary">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </section>
  );
}
