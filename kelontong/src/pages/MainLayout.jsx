import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Jumbotron from "../components/Jumbotron";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div>
      <Navbar />      
      {location.pathname === "/" && <Jumbotron />}
      <Outlet />
    </div>
  );
}
