import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signup, clearError } from "../features/auth/authSlice";

function Signup() {
  const [name, setName] = useState("");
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
    dispatch(signup({ name: name.trim(), email: email.trim(), password }));
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="border border-black/10 rounded-3xl p-8 bg-white">
        <h1 className="text-3xl font-black uppercase tracking-tight">
          Create Account
        </h1>
        <p className="text-sm text-black/60 mt-2">
          Sign up and get 20% off your first order.
        </p>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-[#F0F0F0] rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
            />
          </div>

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
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full bg-[#F0F0F0] rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-3 text-sm font-medium hover:bg-black/85 cursor-pointer transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center text-black/60 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-black font-semibold underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;