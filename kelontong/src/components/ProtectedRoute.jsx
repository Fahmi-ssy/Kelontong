import { Navigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";

export default function ProtectedRoute({ children }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const location = useLocation();

  if (!currentUser) {
    Swal.fire({
      icon: 'warning',
      title: 'Access Denied',
      text: 'You must be logged in to access Favorites!',
      confirmButtonColor: '#0077cc',
    }).then(() => {
      
      window.location.href = "/login";
    });

    return null; 
  }

  return children;
}
