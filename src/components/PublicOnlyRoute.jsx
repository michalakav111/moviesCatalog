import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../pages/auth.jsx";

function PublicOnlyRoute() {

  const { user } = useAuth();
  const location = useLocation();

  console.log("Current user:", user);


  if (user) {
    const from = location.state?.from?.pathname || "/movies";
   
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}
export default PublicOnlyRoute;