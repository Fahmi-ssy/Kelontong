import { useEffect, useState } from "react";
import API from "../helper/http-client";
import Cards from "../components/Cards";

export default function PostList() {
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; 

  async function fetchFruits() {
    try {
      const response = await API.get(); 
      const data = response.data || [];

      const mappedFruits = data.map((fruit) => ({
        id: fruit.id,
        name: fruit.name,
        roman_name: fruit.roman_name,
        type: fruit.type,
        image: fruit.filename || "https://via.placeholder.com/150",
        description: fruit.description || "No description available",
      }));

      setFruits(mappedFruits);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching fruits:", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFruits();
  }, []);

  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFruits = fruits.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(fruits.length / itemsPerPage);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: "#000",
          fontWeight: "900",
          fontSize: "4rem",
          textTransform: "uppercase",
          letterSpacing: "2px",
        }}
      >
        Devil Fruits
      </h1>

      {loading ? (
        <p style={{ textAlign: "center", color: "#000" }}>Loading fruits...</p>
      ) : fruits.length === 0 ? (
        <p style={{ textAlign: "center", color: "#000" }}>No fruits found.</p>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {currentFruits.map((fruit) => (
             <Cards
  key={fruit.id}
  id={fruit.id} 
  title={fruit.name}
  subtitle={fruit.roman_name}
  description={fruit.type}
  image={fruit.image}
/>
            ))}
          </div>

          
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "2rem",
              gap: "0.5rem",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              style={paginationButtonStyle(currentPage === 1)}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                style={paginationButtonStyle(currentPage === page)}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              style={paginationButtonStyle(currentPage === totalPages)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}


const paginationButtonStyle = (active) => ({
  padding: "0.5rem 1rem",
  borderRadius: "6px",
  border: "1px solid #000",
  backgroundColor: active ? "#000" : "#fff",
  color: active ? "#fff" : "#000",
  fontWeight: active ? "700" : "500",
  cursor: "pointer",
  transition: "all 0.2s",
  textDecoration: "none",
  hover: {
    backgroundColor: "#000",
    color: "#fff",
  },
});
