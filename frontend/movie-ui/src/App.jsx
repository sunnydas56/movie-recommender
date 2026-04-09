import { useState } from "react";

function App() {
  const [movie, setMovie] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const getRecommendations = async () => {
    if (!movie) return;

    const response = await fetch(
      `http://127.0.0.1:8000/recommend?movie=${movie}`
    );

    const data = await response.json();
    setRecommendations(data.recommendations);
  };

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#141414",
        color: "white",
        paddingTop: "50px",
      }}
    >
      <h1 style={{ fontSize: "40px" }}>🎬 Movie Recommender</h1>

      <input
        type="text"
        placeholder="Enter movie name"
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
        style={{
          padding: "12px",
          width: "300px",
          borderRadius: "5px",
          border: "none",
          marginTop: "20px",
        }}
      />

      <br /><br />

      <button
        onClick={getRecommendations}
        style={{
          padding: "12px 25px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Recommend
      </button>

      {/* 🎬 Movies Grid */}
      <div
        style={{
          marginTop: "50px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
       {recommendations && recommendations.length > 0 && (
  <div
    style={{
      marginTop: "50px",
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "20px",
    }}
  >
    {recommendations.map((movie, index) => (
      <div
        key={movie.title + index}
        style={{
          width: "180px",
          backgroundColor: "#1f1f1f",
          borderRadius: "10px",
          overflow: "hidden",
          transition: "transform 0.3s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "scale(1.08)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "scale(1)")
        }
      >
       <img
  src={movie.poster || "https://via.placeholder.com/300x450?text=No+Image"}
  alt={movie.title}
  style={{ width: "100%", height: "250px", objectFit: "cover" }}
/>
        <p style={{ padding: "10px", fontSize: "14px" }}>
          {movie.title}
        </p>
      </div>
    ))}
  </div>
)}
      </div>
    </div>
  );
}

export default App;