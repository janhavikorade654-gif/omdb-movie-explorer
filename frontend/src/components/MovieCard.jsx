import { Link } from 'react-router-dom';

export default function MovieCard({ movie }){
  return (
    <div className="card">
      <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'} alt={movie.Title} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <Link to={`/movie/${movie.imdbID}`}>Details</Link>
    </div>
  );
}
