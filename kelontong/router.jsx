import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./src/pages/MainLayout";
import PostList from "./src/pages/PostList";
import DetailFruit from "./src/pages/DetailFruit";
import Favorites from "./src/pages/FavoriteFruit";
import Login from "./src/pages/Login";
import Register from "./src/pages/Register";
import ProtectedRoute from "./src/components/ProtectedRoute"; 

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/", 
        element: <PostList />,
      },
      {
        path: "/detail/:id", 
        element: <DetailFruit />,
      },
      {
        path: "/favorites", 
        element: (
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/login", 
    element: <Login />,
  },
  {
    path: "/register", 
    element: <Register />,
  },
]);
