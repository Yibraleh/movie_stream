import MovieCard from "./components/MovieCard";

const movies = [
  { id: 1, title: "Inception", image: "/movies/inception.jpg" },
  { id: 2, title: "The Dark Knight", image: "/movies/dark-knight.jpg" },
  { id: 3, title: "Interstellar", image: "/movies/interstellar.jpg" },
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Popular Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </div>
  );
}
