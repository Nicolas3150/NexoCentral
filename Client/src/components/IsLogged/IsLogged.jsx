import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../auth/auth.js";

export default function IsLogged({ children }) {
  return isAuthenticated() ? <Navigate to="/area-informatica/admin" /> : children;
}
