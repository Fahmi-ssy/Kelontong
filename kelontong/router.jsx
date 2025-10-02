import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./src/pages/MainLayout";
import PostList from "./src/pages/PostList";
import DetailFruit from "./src/pages/DetailFruit";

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
    ],
  },
]);
