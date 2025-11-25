import { useState } from 'react';
import axios from 'axios';

export default function SearchBar({ setResults, setLoading }){
  const [q, setQ] = useState('');

  async function onSearch(e){
    e.preventDefault();
    if(!q) return;
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:4000/api/search?q=${encodeURIComponent(q)}`);
      setResults(res.data.Search || []);
    } catch(err){
      console.error('Search error', err?.message || err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSearch} style={{marginBottom:20}}>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search movies..." />
      <button type="submit">Search</button>
    </form>
  );
}