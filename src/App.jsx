import { useEffect, useState } from "react";
import "./App.css";

function App() {

  // State Management
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // API Fetch Function
  useEffect(() => {

    const fetchCharacters = async () => {

      setIsLoading(true);
      setError("");

      try {

        // Anime Character API
        const response = await fetch(
          `https://api.jikan.moe/v4/characters?q=${searchQuery}&limit=20`
        );

        // Error Handling
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        // Convert Response to JSON
        const result = await response.json();

        // Store API Data
        setData(result.data);

      } catch (err) {

        // Show Error Message
        setError(
          "Unable to fetch anime characters."
        );

      } finally {

        // Stop Loader
        setIsLoading(false);
      }
    };

    fetchCharacters();

  }, [searchQuery]);

  return (
    <div className="container">

      <h1 className="logo">
  アニ<span>Otaku Habu</span>
</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search anime character..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search"
      />

      {/* Character Count */}
      <p className="count">
        Total Characters: {data.length}
      </p>

      {/* Loader */}
      {isLoading && <div className="loader"></div>}

      {/* Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Cards */}
      <div className="grid">

        {data.map((item) => (

          <div className="card" key={item.mal_id}>

            <img
              src={item.images.jpg.image_url}
              alt={item.name}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/230x320?text=No+Image";
              }}
            />

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>
    </div>
  );
}

export default App;