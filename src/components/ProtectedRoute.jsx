import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();

  // Citizen login is a popup card now, not a page — bounce home and ask the header to open it.
  useEffect(() => {
    if (!user && role === "citizen") {
      window.dispatchEvent(new CustomEvent("bhusetu:open-login"));
    }
  }, [user, role]);

  if (!user) {
    return <Navigate to={role === "official" ? "/department/login" : "/"} replace />;
  }

  if (user.role !== role) {
    // Logged in, but as the wrong role for this route — send them to their own portal's home.
    return <Navigate to={user.role === "official" ? "/department/dashboard" : "/"} replace />;
  }

  return children;
}
