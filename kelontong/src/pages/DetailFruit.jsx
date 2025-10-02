import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../helper/http-client";

export default function DetailFruit() {
  const { id } = useParams();
  const [fruit, setFruit] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFruit() {
      try {
        const response = await API.get(); 
        const allFruits = response.data || [];

        
        const foundFruit = allFruits.find(
          (item) => item.id === Number(id)
        );

        setFruit(foundFruit);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching fruit:", error);
        setLoading(false);
      }
    }

    fetchFruit();
  }, [id]);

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

        <Link
          to="/"
          className="mt-6 inline-block text-blue-500 hover:underline font-semibold"
        >
          ← Back to Fruits
        </Link>
      </div>
    </div>
  );
}
