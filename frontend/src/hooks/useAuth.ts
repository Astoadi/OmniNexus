import { useSelector, useDispatch } from "react-redux";
import { logout, setCredentials } from "../redux/Auth/authSlice";
import type { RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Grab user and token from state
  const { user, token } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  return {
    user,
    token,
    isAuthenticated: !!token, //true if token exists
    role: user?.role || null,
    logout: handleLogout,
    setCredentials,
  };
};
