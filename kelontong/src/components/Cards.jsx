import { Link } from "react-router-dom";

export default function Cards({ id, title, subtitle, description, image }) {
  return (
    <Link to={`/detail/${id}`}>
      <div className="bg-gray-800 text-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
        <div className="w-full h-64 bg-gray-900 flex items-center justify-center overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain transition-transform duration-500 hover:scale-110"
          />
        </div>
        <div className="p-4">
          <h2 className="text-xl font-bold">{title}</h2>
          {subtitle && (
            <h3 className="text-md italic text-gray-300">{subtitle}</h3>
          )}
          <p className="text-sm mt-2 text-gray-400">{description}</p>
        </div>
      </div>
    </Link>
  );
}
