import React, { useEffect, useState } from "react";
import { useLoginMutation, useSignupMutation } from "../../redux/Auth/authApi";
import { useNavigate } from "react-router-dom";
import type { UserRoles } from "../../types/User";
import { useSnackbar } from "../../context/useSnackBar";
import { useAuth } from "../../hooks/useAuth";

const Auth: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { showSnackbar } = useSnackbar();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  // RTK Query Hooks
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  const [signup, { isLoading: isSigningUp }] = useSignupMutation();

  const isLoading = isLoggingIn || isSigningUp;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleRedirect = (userRole: UserRoles) => {
    switch (userRole) {
      case "admin":
        navigate("/admin/dashboard");
        break;
      case "mall_owner":
        navigate("/mall/dashboard");
        break;
      case "shop_owner":
        navigate("/shop/dashboard");
        break;
      default:
        navigate("/product/all"); // Customer default
    }
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const result = await login({
          email: formData.email,
          password: formData.password,
        }).unwrap();
        //console.log("Login Success:", result);
        showSnackbar(result?.message, "info");
        handleRedirect(result?.user?.role);
      } else {
        const result = await signup(formData).unwrap();
        //console.log("Signup Success:", result);
        showSnackbar(result?.message, "info");
        navigate("/auth");
      }
    } catch (err) {
      showSnackbar(err.data.message || "wrong inputs", "error");
      console.error("Failed to authenticate:", err);
    }
  };
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/product/all");
      return;
    }
  }, [navigate, isAuthenticated]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 shadow-xl rounded-2xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-8">
          {isLogin ? "Login" : "Join Us"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="text-sm font-semibold text-gray-600">
                Full Name
              </label>
              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                onChange={handleChange}
              />
            </div>
          )}

          <div>
            <label className="text-sm font-semibold text-gray-600">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
              onChange={handleChange}
            />
          </div>

          {!isLogin && (
            <div>
              <label
                htmlFor="role"
                className="text-sm font-semibold text-gray-600"
              >
                Role
              </label>
              <select
                id="role"
                name="role"
                className="w-full mt-1 p-3 border rounded-lg bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="customer">Customer</option>
                <option value="shop_owner">Shop Owner</option>
                <option value="mall_owner">Mall Owner</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {isLoading
              ? "Processing..."
              : isLogin
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="w-full mt-6 text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
        >
          {isLogin
            ? "New here? Create an account"
            : "Already have an account? Log in"}
        </button>
      </div>
    </div>
  );
};

export default Auth;
