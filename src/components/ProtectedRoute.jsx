
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../pages/auth.jsx";
import Login from "../pages/Login.jsx";

function ProtectedRoute() {

  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    //  const from = location.state?.from?.pathname || "/movies";
    return (
        
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />

    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
