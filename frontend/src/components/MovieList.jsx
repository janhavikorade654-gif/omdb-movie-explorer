import MovieCard from './MovieCard';

export default function MovieList({ results }){
  if(!results) return null;
  if(results.length === 0) return <p>No results</p>;
  return (
    <div className="movie-grid">
      {results.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
    </div>
  );
}