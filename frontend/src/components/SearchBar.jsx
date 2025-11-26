import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      marginBottom: "20px"
    }}>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "12px 18px",
          width: "350px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
          outline: "none",
          marginRight: "8px"
        }}
      />
      <button
        onClick={() => onSearch(query)}
        style={{
          padding: "12px 20px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        Search
      </button>
    </div>
  );
}