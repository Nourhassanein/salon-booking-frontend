import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roleAllowed }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roleAllowed && user.role !== roleAllowed) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;