import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, clearError } from "../features/auth/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email: email.trim(), password }));
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="border border-black/10 rounded-3xl p-8 bg-white">
        <h1 className="text-3xl font-black uppercase tracking-tight">
          Welcome Back
        </h1>
        <p className="text-sm text-black/60 mt-2">
          Sign in to your SHOP.CO account to continue shopping.
        </p>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#F0F0F0] rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#F0F0F0] rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-3 text-sm font-medium hover:bg-black/85 cursor-pointer transition"
          >
            Log In
          </button>
        </form>

        <p className="text-sm text-center text-black/60 mt-6">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-black font-semibold underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;