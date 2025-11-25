import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function MovieDetail(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(()=>{
    async function load(){
      try {
        const res = await axios.get(`http://localhost:4000/api/movie/${id}`);
        setMovie(res.data);
      } catch(err){
        console.error('Movie detail error', err?.message || err);
      }
    }
    load();
  }, [id]);

  if(!movie) return <div className="container"><p>Loading...</p></div>;
  if(movie.Response === 'False') return <div className="container"><p>{movie.Error}</p></div>;

  return (
    <div className="container">
      <Link to="/">← Back</Link>
      <h1>{movie.Title} ({movie.Year})</h1>
      <div style={{display:'flex', gap:20, alignItems:'flex-start'}}>
        <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'} alt={movie.Title} style={{width:300}} />
        <div>
          <h3>Plot</h3>
          <p>{movie.Plot}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}