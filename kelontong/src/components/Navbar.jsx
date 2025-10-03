import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-black dark:border-gray-800 sticky top-0 z-50 w-full">
      <div className="w-full flex flex-wrap items-center justify-between px-6 py-4">
        
        <Link
          to="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg"
            className="h-6"
            alt="Adidas Logo"
          />
          <span className="self-center text-xl font-bold tracking-wide text-black dark:text-white">
            KELONTONG
          </span>
        </Link>

        
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-black rounded-lg md:hidden hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Menu */}
        <div className="hidden w-full md:flex md:justify-center md:w-auto" id="navbar-default">
          <ul className="flex flex-col md:flex-row md:space-x-8 mt-4 md:mt-0">
            <li>
              <Link
                to="/"
                className="block py-2 px-3 text-black hover:text-gray-600 md:p-0 dark:text-white dark:hover:text-gray-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/favorites"
                className="block py-2 px-3 text-black hover:text-gray-600 md:p-0 dark:text-white dark:hover:text-gray-300"
              >
                Favorites
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
