import { useState } from 'react';
import SearchBar from './SearchBar';
import MovieList from './MovieList';

export default function Home(){
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="container">
      <header>
        <h1>OMDB Movie Explorer</h1>
      </header>

      <SearchBar setResults={setResults} setLoading={setLoading} />
      {loading ? <p>Loading...</p> : <MovieList results={results} />}
    </div>
  );
}
