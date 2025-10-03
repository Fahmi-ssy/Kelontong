import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import API from "../helper/http-client";

export default function DetailFruit() {
  const { id } = useParams();
  const [fruit, setFruit] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchFruit() {
      try {
        const response = await API.get(); 
        const allFruits = response.data || [];
        const foundFruit = allFruits.find((item) => item.id === Number(id));
        setFruit(foundFruit);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching fruit:", error);
        setLoading(false);
      }
    }
    fetchFruit();
  }, [id]);

  const handleAddFavorite = () => {
    if (!fruit) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to add favorites!",
        confirmButtonColor: "#0077cc"
      }).then(() => {
        navigate("/login");
      });
      return;
    }

    
    const favorites = currentUser.favorites || [];

    const exists = favorites.some((f) => f.id === fruit.id);
    if (exists) {
      Swal.fire({
        icon: "info",
        title: "Already Added",
        text: `${fruit.name} is already in your favorites!`,
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    
    currentUser.favorites.push(fruit);
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    Swal.fire({
      icon: "success",
      title: "Added!",
      text: `${fruit.name} added to your favorites!`,
      timer: 1500,
      showConfirmButton: false,
    });
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (!fruit) return <p className="text-center mt-8">Fruit not found.</p>;

  return (
    <div className="max-w-5xl mx-auto my-10 p-6 flex flex-col md:flex-row bg-gray-900 text-white rounded-xl shadow-lg gap-8">
      <div className="md:w-1/2 flex items-center justify-center">
        <img
          src={fruit.filename}
          alt={fruit.name}
          className="w-full h-auto object-contain rounded-lg shadow-lg"
        />
      </div>

      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-4xl font-extrabold mb-4">{fruit.name}</h1>
        <h2 className="text-2xl italic text-gray-400 mb-4">{fruit.roman_name}</h2>
        <p className="text-lg text-gray-300 mb-4">{fruit.type}</p>
        <p className="text-gray-300">{fruit.description}</p>

        <button
          onClick={handleAddFavorite}
          className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
        >
          ⭐ Add to Favorites
        </button>

        <Link
          to="/"
          className="mt-6 inline-block text-blue-400 hover:underline font-semibold"
        >
          ← Back to Fruits
        </Link>
      </div>
    </div>
  );
}
