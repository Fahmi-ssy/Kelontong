import { Outlet } from "react-router-dom"; // ✅ import Outlet
import Jumbotron from "../components/Jumbotron";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="w-full min-h-screen bg-gray-900">
      <Navbar />
      
      <Jumbotron />
      
      <main className="w-full">
        
        <Outlet />
      </main>
      
    </div>
  );
}
