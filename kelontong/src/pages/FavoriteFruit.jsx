import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to see your favorites!",
        confirmButtonColor: "#0077cc",
      }).then(() => {
        navigate("/login");
      });
      return;
    }
    setFavorites(currentUser.favorites || []);
  }, [navigate]);

  const removeFavorite = (id) => {
    Swal.fire({
      icon: "question",
      title: "Are you sure?",
      text: "Do you want to remove this fruit from favorites?",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) return;

        const updatedFavorites = currentUser.favorites.filter((f) => f.id !== id);
        currentUser.favorites = updatedFavorites;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        setFavorites(updatedFavorites);

        Swal.fire({
          icon: "success",
          title: "Removed!",
          text: "Fruit removed from favorites.",
          timer: 1200,
          showConfirmButton: false,
        });
      }
    });
  };

  if (favorites.length === 0)
    return (
      <p style={{ textAlign: "center", marginTop: "3rem", fontSize: "1.2rem", color: "#ccc" }}>
        No favorites yet.
      </p>
    );

  return (
    <div style={{ padding: "2rem" }}>
      <h1
        style={{
          textAlign: "center",
          fontSize: "2rem",
          marginBottom: "2rem",
          fontWeight: "700",
          color: "#fff",
        }}
      >
        Your Favorite Fruits
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {favorites.map((fruit) => (
          <div
            key={fruit.id}
            style={{
              background: "linear-gradient(145deg, #1f1f1f, #2c2c2c)",
              borderRadius: "15px",
              boxShadow: "0 8px 15px rgba(0,0,0,0.5)",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 12px 20px rgba(0,0,0,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.5)";
            }}
          >
            <img
              src={fruit.filename}
              alt={fruit.name}
              style={{ width: "120px", height: "120px", borderRadius: "12px" }}
            />
            <h2
              style={{
                marginTop: "1rem",
                fontWeight: "600",
                fontSize: "1.1rem",
                color: "#fff",
              }}
            >
              {fruit.name}
            </h2>
            <button
              onClick={() => removeFavorite(fruit.id)}
              style={{
                marginTop: "0.8rem",
                padding: "0.4rem 0.8rem",
                background: "#ff4d4f",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#d9363e")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#ff4d4f")}
            >
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
